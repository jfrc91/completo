<?php
// This file is part of Moodle - https://moodle.org/
//
// Moodle is free software: you can redistribute it and/or modify
// it under the terms of the GNU General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// Moodle is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU General Public License for more details.
//
// You should have received a copy of the GNU General Public License
// along with Moodle.  If not, see <https://www.gnu.org/licenses/>.

/**
 * Strings for component 'quizaccess_onesession', language 'es', version '4.3'.
 *
 * @package     quizaccess_onesession
 * @category    string
 * @copyright   1999 Martin Dougiamas and contributors
 * @license     https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */

defined('MOODLE_INTERNAL') || die();

$string['anothersession'] = 'Está intentando acceder a un intento de prueba de conocimiento desde un ordenador, dispositivo o navegador diferente del que usó para iniciar el prueba de conocimiento. Si cerró accidentalmente su navegador, por favor contacte a su instructor.';
$string['eventattemptblocked'] = 'Se bloqueó el intento del aprendiz para continuar haciendo el prueba de conocimiento utilizando otro dispositivo';
$string['eventattemptunlocked'] = 'Al aprendiz se le permitió continuar el prueba de conocimiento usando otro dispositivo';
$string['onesession'] = 'Bloquear conexiones simultáneas';
$string['onesession:unlockattempt'] = 'Desbloquear intento de prueba de conocimiento';
$string['onesession_help'] = 'Si está habilitado, los usuarios pueden continuar el intento del prueba de conocimiento solo en la misma sesión del explorador. Cualquier tentativa de abrir el mismo intento de prueba de conocimiento utilizando otro ordenador, dispositivo o navegador será bloqueado. Esto puede ser útil para estar seguro de que nadie ayuda a los aprendices abriendo el mismo intento del prueba de conocimiento en otro equipo.';
$string['pluginname'] = 'Regla de acceso a prueba de conocimiento: bloquear sesiones simultáneas';
$string['studentinfo'] = '¡Atención! Está prohibido cambiar de dispositivo mientras se contesta este prueba de conocimiento. Tenga en cuenta que después de comenzar la prueba, se bloquearán todas las conexiones a esta prueba con otras computadoras, dispositivos y navegadores. No cierre la ventana del navegador hasta el final del intento, de lo contrario no podrá completar esta prueba.';
$string['unlockthisattempt'] = 'Permita que el aprendiz continúe este intento usando otro dispositivo';
$string['unlockthisattempt_header'] = 'Bloquear conexiones simultáneas';
