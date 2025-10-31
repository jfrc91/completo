import React, { useRef, useEffect, useState, useCallback } from 'react';
import AttoButton from './AttoButton';
import { uploadFile } from '../../services/uploadAdapter';
import { ReactComponent as BoldIcon } from '../../assets/atto-icons/bold.svg';
import { ReactComponent as ItalicIcon } from '../../assets/atto-icons/italic.svg';
import { ReactComponent as UnorderedListIcon } from '../../assets/atto-icons/unordered-list.svg';
import { ReactComponent as OrderedListIcon } from '../../assets/atto-icons/ordered-list.svg';
import { ReactComponent as IndentIcon } from '../../assets/atto-icons/indent.svg';
import { ReactComponent as OutdentIcon } from '../../assets/atto-icons/outdent.svg';
import { ReactComponent as LinkIcon } from '../../assets/atto-icons/link.svg';
import { ReactComponent as UnlinkIcon } from '../../assets/atto-icons/unlink.svg';
import { ReactComponent as ImageIcon } from '../../assets/atto-icons/image.svg';
import { ReactComponent as AttachIcon } from '../../assets/atto-icons/attachment.svg';
import { ReactComponent as EmojiIcon } from '../../assets/atto-icons/emoji.svg';
import { ReactComponent as RecordIcon } from '../../assets/atto-icons/record.svg';
import { ReactComponent as VideoIcon } from '../../assets/atto-icons/video.svg';
import { ReactComponent as H5PIcon } from '../../assets/atto-icons/h5p.svg';
import { ReactComponent as AccessibilityIcon } from '../../assets/atto-icons/accessibility.svg';
import { ReactComponent as MoreIcon } from '../../assets/atto-icons/more.svg';

// Minimal Atto-like toolbar component. Uses a contentEditable editor and
// document.execCommand for commands (sufficient for a quick port). The file
// upload buttons use uploadAdapter which is configurable via env vars.

export default function AttoToolbar({ value, onChange, placeholder }) {
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const attachInputRef = useRef(null);
  // keep a ref for the selection range (used to restore selection if needed)
  const selectionRangeRef = useRef(null);
  const [activeStates, setActiveStates] = useState({
    bold: false,
    italic: false,
    unordered: false,
    ordered: false,
    link: false,
    indent: false,
    outdent: false,
  });

  const updateActiveStates = useCallback(() => {
    try {
      const bold = document.queryCommandState && document.queryCommandState('bold');
      const italic = document.queryCommandState && document.queryCommandState('italic');
      const unordered = document.queryCommandState && document.queryCommandState('insertUnorderedList');
      const ordered = document.queryCommandState && document.queryCommandState('insertOrderedList');
      const indent = document.queryCommandState && document.queryCommandState('indent');
      const outdent = document.queryCommandState && document.queryCommandState('outdent');

      // detect link by checking if selection is inside an <a>
      let link = false;
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        let node = sel.anchorNode;
        while (node) {
          if (node.nodeType === 1 && node.tagName && node.tagName.toLowerCase() === 'a') { link = true; break; }
          node = node.parentNode;
        }
      }

      setActiveStates({ bold, italic, unordered, ordered, link, indent, outdent });
    } catch (e) {
      // ignore in unusual environments
    }
  }, []);

  function syncValue() {
    if (!editorRef.current) return;
    const html = editorRef.current.innerHTML;
    onChange && onChange(html);
  }

  useEffect(() => {
    // initialize editor content
    if (editorRef.current && value !== undefined) {
      // set as HTML
      editorRef.current.innerHTML = value || '';
      // update button states after initializing content
      setTimeout(() => updateActiveStates(), 0);
    }
  }, [value, updateActiveStates]);

  function exec(cmd, value) {
    if (!editorRef.current) return;
    editorRef.current.focus();
    document.execCommand(cmd, false, value);
    syncValue();
    // update active states after command runs
    // use a small timeout to allow the browser to update selection/formatting
    setTimeout(() => updateActiveStates(), 0);
  }

  function handleInput() {
    syncValue();
  }

  function handleFileSelect(e, type = 'image') {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    // upload then insert
    uploadFile(file).then(({ url }) => {
      if (type === 'image') {
        exec('insertImage', url);
      } else {
        // attachment: insert link
        const a = document.createElement('a');
        a.href = url;
        a.textContent = file.name;
        a.target = '_blank';
        insertNodeAtCursor(a);
        syncValue();
      }
    }).catch(err => {
      // eslint-disable-next-line no-console
      console.error('Upload failed', err);
      alert('Upload failed: ' + err.message);
    }).finally(() => {
      e.target.value = null; // reset input
    });
  }

  function insertNodeAtCursor(node) {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) {
      editorRef.current.appendChild(node);
      return;
    }
    const range = sel.getRangeAt(0);
    range.deleteContents();
    range.insertNode(node);
    // move caret after node
    range.setStartAfter(node);
    range.setEndAfter(node);
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function handleLink() {
    const url = window.prompt('Introduce la URL');
    if (!url) return;
    exec('createLink', url);
  }

  function handleUnlink() {
    exec('unlink');
  }

  function handleH5P() {
    // For now open a stub modal (prompt) to insert H5P embed code or URL
    const iframeUrl = window.prompt('Pega la URL de H5P o código embed (iframe)');
    if (!iframeUrl) return;
    // try to detect iframe markup
    if (iframeUrl.trim().startsWith('<iframe')) {
      const wrapper = document.createElement('div');
      wrapper.innerHTML = iframeUrl;
      insertNodeAtCursor(wrapper);
    } else {
      const iframe = document.createElement('iframe');
      iframe.src = iframeUrl;
      iframe.width = '100%';
      iframe.height = '400';
      insertNodeAtCursor(iframe);
    }
    syncValue();
  }

  // expose a simple API for parent to focus editor
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    function saveSelection() {
      const s = window.getSelection();
      if (s && s.rangeCount > 0) selectionRangeRef.current = s.getRangeAt(0);
    }
    el.addEventListener('keyup', saveSelection);
    el.addEventListener('mouseup', saveSelection);
    // update active states on interactions
    el.addEventListener('keyup', updateActiveStates);
    el.addEventListener('mouseup', updateActiveStates);
    // also listen for global selection changes
    document.addEventListener('selectionchange', updateActiveStates);
    return () => {
      el.removeEventListener('keyup', saveSelection);
      el.removeEventListener('mouseup', saveSelection);
      el.removeEventListener('keyup', updateActiveStates);
      el.removeEventListener('mouseup', updateActiveStates);
      document.removeEventListener('selectionchange', updateActiveStates);
    };
  }, [updateActiveStates]);

  return (
    <div className="atto-toolbar" style={{ marginBottom: 8 }}>
      <div className="atto-toolbar-row" role="toolbar" aria-label="Atto toolbar">
        <AttoButton title="Formato" onClick={() => { /* placeholder for dropdown */ }} ariaLabel="format" className="atto-format-btn">
          <span className="atto-icon">A</span>
          <span className="caret">▾</span>
        </AttoButton>
        <AttoButton title="Negrita" onClick={() => exec('bold')} ariaLabel="bold" active={activeStates.bold}><BoldIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Cursiva" onClick={() => exec('italic')} ariaLabel="italic" active={activeStates.italic}><ItalicIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Viñetas" onClick={() => exec('insertUnorderedList')} ariaLabel="unordered-list" active={activeStates.unordered}><UnorderedListIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Lista numerada" onClick={() => exec('insertOrderedList')} ariaLabel="ordered-list" active={activeStates.ordered}><OrderedListIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Aumentar sangría" onClick={() => exec('indent')} ariaLabel="indent" active={activeStates.indent}><IndentIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Disminuir sangría" onClick={() => exec('outdent')} ariaLabel="outdent" active={activeStates.outdent}><OutdentIcon className="atto-icon" /></AttoButton>
        <div className="atto-sep" aria-hidden />
  <AttoButton title="Enlace" onClick={handleLink} ariaLabel="link" active={activeStates.link}><LinkIcon className="atto-icon" /></AttoButton>
  <AttoButton title="Quitar enlace" onClick={handleUnlink} ariaLabel="unlink"><UnlinkIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Emoticonos" onClick={() => { const emoji = window.prompt('Inserta emoji'); if (emoji) { document.execCommand('insertText', false, emoji); syncValue(); } }}><EmojiIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Imagen" onClick={() => fileInputRef.current && fileInputRef.current.click()} ariaLabel="image"><ImageIcon className="atto-icon" />
          <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleFileSelect(e, 'image')} />
        </AttoButton>
        <AttoButton title="Adjuntar" onClick={() => attachInputRef.current && attachInputRef.current.click()} ariaLabel="attachment"><AttachIcon className="atto-icon" />
          <input ref={attachInputRef} type="file" style={{ display: 'none' }} onChange={(e) => handleFileSelect(e, 'attachment')} />
        </AttoButton>
        <AttoButton title="Grabar audio" onClick={() => alert('Se abriría el grabador (stub)')} ariaLabel="record"><RecordIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Vídeo" onClick={() => alert('Insertar vídeo (stub)')} ariaLabel="video"><VideoIcon className="atto-icon" /></AttoButton>
        <div className="atto-spacer" style={{ flex: 1 }} />
        <AttoButton title="H5P" onClick={handleH5P} ariaLabel="h5p"><H5PIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Accesibilidad" onClick={() => alert('Accesibility options')} ariaLabel="accessibility"><AccessibilityIcon className="atto-icon" /></AttoButton>
        <AttoButton title="Mostrar más" onClick={() => alert('Más opciones')} ariaLabel="more" className="atto-icon-btn"><MoreIcon className="atto-icon" /></AttoButton>
      </div>
      <div
        ref={editorRef}
        className="mform-input atto-textarea"
        contentEditable
        onInput={handleInput}
        data-placeholder={placeholder || ''}
        style={{ whiteSpace: 'pre-wrap' }}
        suppressContentEditableWarning
      />
    </div>
  );
}
