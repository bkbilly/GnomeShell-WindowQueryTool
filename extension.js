import { Extension, gettext as _ } from 'resource:///org/gnome/shell/extensions/extension.js';
import Gio from 'gi://Gio';

const OBJECT_PATH = '/org/gnome/Shell/Extensions/WindowQueryTool';
const DBUS_SCHEMA = `
<node>
    <interface name="org.gnome.Shell.Extensions.WindowQueryTool">
        <method name="GetWindowInfo">
            <arg type="s" direction="out" name="json_result"/>
        </method>
    </interface>
</node>`;


export default class FocusedWindowDbus extends Extension {
  
  // The method name now correctly matches the D-Bus schema: GetWindowInfo
  GetWindowInfo() {
    const focusedWindow = global.display.focus_window;
    const windowActors = global.get_window_actors();
    
    const focusedTitle = focusedWindow ? focusedWindow.get_title() : "";
    let isFullscreen = false;
    let fullscreenTitle = "";
    for (const actor of windowActors) {
        if (actor.meta_window.is_fullscreen()) {
            isFullscreen = true;
            fullscreenTitle = actor.meta_window.get_title();
            break; 
        }
    }

    const result = JSON.stringify({
        focused_window_title: focusedTitle,
        is_any_window_fullscreen: isFullscreen,
        fullscreen_window_title: fullscreenTitle 
    });
    return result;
  }


  enable() {
    this._dbus = Gio.DBusExportedObject.wrapJSObject(DBUS_SCHEMA, this);
    this._dbus.export(
      Gio.DBus.session,
      OBJECT_PATH
    );
  }

  disable() {
    this._dbus.flush();
    this._dbus.unexport();
    delete this._dbus;
  }
}