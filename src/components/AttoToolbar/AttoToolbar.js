import React, { useRef, useEffect, useState, useCallback } from 'react';
import AttoButton from './AttoButton';
import { uploadFile } from '../../services/uploadAdapter';
// Use text letters for bold/italic to match Moodle Atto (B and italic I)
// Indent icon will use Font Awesome glyph to match Moodle (removed local SVG import)
// Use Font Awesome icon glyphs (rendered as <i>) for a closer match to Moodle
// Image icon will use Font Awesome glyph to match Moodle
// attachment icon replaced by Font Awesome glyph; removed local SVG import
// Emoji will use Font Awesome glyph to match Moodle
// Emoji and record will use Font Awesome glyphs where appropriate
// Video actions will use Font Awesome glyphs for visual parity
import { ReactComponent as UnorderedListIcon } from '../../assets/atto-icons/unordered-list.svg';
import { ReactComponent as OrderedListIcon } from '../../assets/atto-icons/ordered-list.svg';
import { ReactComponent as OutdentIcon } from '../../assets/atto-icons/outdent.svg';
import { ReactComponent as IndentIcon } from '../../assets/atto-icons/indent.svg';
import { ReactComponent as H5PIcon } from '../../assets/atto-icons/h5p.svg';
// Accessibility icon will use Font Awesome glyph for visual parity
// Expand icon will use Font Awesome glyph for visual parity with Moodle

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
      // Only set innerHTML when necessary to avoid resetting caret while typing.
      const el = editorRef.current;
      const newHtml = value || '';
      try {
        const isFocused = (document.activeElement === el);
        // If the content is already the same, do nothing.
        if (el.innerHTML !== newHtml) {
          if (isFocused) {
            // If the editor is focused, avoid replacing innerHTML because
            // that resets the selection/caret. Instead, skip updating here
            // and let the user continue typing. External updates while the
            // editor is focused are rare; consider implementing a smarter
            // diff/merge if needed later.
            // (We still schedule active-state update below.)
          } else {
            // Safe to replace content when editor is not focused.
            el.innerHTML = newHtml;
          }
        }
      } catch (e) {
        // fallback: on error, set innerHTML conservatively
        try { editorRef.current.innerHTML = newHtml; } catch (e2) { /* ignore */ }
      }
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
        {/* 1. Mostrar más (Expandir) - use Font Awesome level-down glyph to match Moodle */}
        <AttoButton title="Mostrar más" onClick={() => alert('Más opciones')} ariaLabel="more" className="atto-more-btn">
          <i className="icon fa fa-level-down fa-fw" aria-hidden="true" />
        </AttoButton>

        {/* 2-4. Agrupar: Formato / Negrita / Cursiva */}
        <div className="atto-format-group" role="group" aria-label="format controls">
          <AttoButton title="Formato" onClick={() => { /* placeholder for dropdown */ }} ariaLabel="format" className="atto-format-btn">
            <span className="atto-icon">A</span>
            <span className="caret">▾</span>
          </AttoButton>

          {/* Negrita */}
          <AttoButton title="Negrita" onClick={() => exec('bold')} ariaLabel="bold" active={activeStates.bold}>
            <span className="atto-icon atto-letter atto-bold">B</span>
          </AttoButton>

          {/* Cursiva */}
          <AttoButton title="Cursiva" onClick={() => exec('italic')} ariaLabel="italic" active={activeStates.italic}>
            <span className="atto-icon atto-letter atto-italic">I</span>
          </AttoButton>
        </div>

        {/* 6-9. Agrupar: Viñetas / Lista numerada / Sangría inversa / Sangría */}
        <div className="atto-list-group" role="group" aria-label="list controls">

          {/* Lista desordenada (viñetas) */}
          <AttoButton title="Viñetas" onClick={() => exec('insertUnorderedList')} ariaLabel="unordered-list" active={activeStates.unordered}>
            <UnorderedListIcon className="atto-icon" />
          </AttoButton>

          {/* Lista ordenada (numerada) */}
          <AttoButton title="Lista numerada" onClick={() => exec('insertOrderedList')} ariaLabel="ordered-list" active={activeStates.ordered}>
            <OrderedListIcon className="atto-icon" />
          </AttoButton>

          {/* Sangría inversa (outdent) */}
          <AttoButton title="Sangría inversa" onClick={() => exec('outdent')} ariaLabel="outdent" active={activeStates.outdent}>
            <OutdentIcon className="atto-icon" />
          </AttoButton>

          {/* Sangría (indent) */}
          <AttoButton title="Sangría" onClick={() => exec('indent')} ariaLabel="indent" active={activeStates.indent}>
            <IndentIcon className="atto-icon" />
          </AttoButton>
  </div>

  {/* separador eliminado entre Sangría y Enlace para quitar la línea visual */}

  {/* 10-11. Agrupar: Enlace / Quitar enlace */}
        <div className="atto-link-group" role="group" aria-label="link controls">
          <AttoButton title="Enlace" onClick={handleLink} ariaLabel="link" active={activeStates.link}>
            <i className="icon fa fa-link fa-fw" aria-hidden="true" />
          </AttoButton>
          <AttoButton title="Quitar enlace" onClick={handleUnlink} ariaLabel="unlink">
            <i className="icon fa fa-unlink fa-fw" aria-hidden="true" />
          </AttoButton>
        </div>

  {/* 12. Selector de emojis */}
        {/* 12-18. Agrupar controles de medios: Emoticonos, Imagen, Media, Grabar audio/video, Adjuntar, H5P */}
        <div className="atto-media-group" role="group" aria-label="media controls">
          {/* Emoticonos */}
          <AttoButton title="Emoticonos" onClick={() => { const emoji = window.prompt('Inserta emoji'); if (emoji) { document.execCommand('insertText', false, emoji); syncValue(); } }} ariaLabel="emoji"><i className="icon fa fa-smile-o fa-fw" aria-hidden="true" /></AttoButton>

          {/* Imagen */}
          <AttoButton title="Imagen" onClick={() => fileInputRef.current && fileInputRef.current.click()} ariaLabel="image">
            <i className="icon fa fa-picture-o fa-fw" aria-hidden="true" />
            <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleFileSelect(e, 'image')} />
          </AttoButton>

          {/* Insertar/editar fichero audio/video */}
          <AttoButton title="Insertar audio/video" onClick={() => alert('Insertar/editar audio/video (stub)')} ariaLabel="media">
            <i className="icon fa fa-file-video-o fa-fw" aria-hidden="true" />
          </AttoButton>

          {/* Grabar audio */}
          <AttoButton title="Grabar audio" onClick={() => alert('Se abriría el grabador (stub)')} ariaLabel="record-audio"><i className="icon fa fa-microphone fa-fw" aria-hidden="true" /></AttoButton>

          {/* Grabar vídeo */}
          <AttoButton title="Grabar vídeo" onClick={() => alert('Grabar vídeo (stub)')} ariaLabel="record-video"><i className="icon fa fa-video-camera fa-fw" aria-hidden="true" /></AttoButton>

          {/* Gestionar ficheros (adjuntar) */}
          <AttoButton title="Gestionar ficheros" onClick={() => attachInputRef.current && attachInputRef.current.click()} ariaLabel="manage-files">
            <i className="icon fa fa-files-o fa-fw" aria-hidden="true" />
            <input ref={attachInputRef} type="file" style={{ display: 'none' }} onChange={(e) => handleFileSelect(e, 'attachment')} />
          </AttoButton>

            {/* H5P */}
            <AttoButton title="H5P" onClick={handleH5P} ariaLabel="h5p"><H5PIcon className="atto-icon atto-h5p-icon" /></AttoButton>
  </div>

  {/* 19-20. Agrupar: Comprobaciones de accesibilidad / Ayudante lector de pantalla */}
        <div className="atto-access-group" role="group" aria-label="accessibility controls">
          <AttoButton title="Comprobaciones de accesibilidad" onClick={() => alert('Comprobaciones de accesibilidad (stub)')} ariaLabel="accessibility">
            <i className="icon fa fa-universal-access fa-fw" aria-hidden="true" />
          </AttoButton>

          <AttoButton title="Ayudante lector de pantalla" onClick={() => alert('Ayudante de lector de pantalla (stub)')} ariaLabel="screen-reader">
            <i className="icon fa fa-braille fa-fw" aria-hidden="true" />
          </AttoButton>
        </div>
        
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
