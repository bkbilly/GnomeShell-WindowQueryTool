# 💻 Window Query Tool (GNOME Shell Extension)

A lightweight GNOME Shell Extension designed to securely expose critical window status information via a custom D-Bus service. This allows external applications (such as status bars, system monitors, or scripting layers) to retrieve real-time data about the desktop environment without requiring GNOME Shell's "unsafe mode."

## ✨ Features

This extension provides three critical pieces of window status information:

  * **Focused Window Title:** Retrieves the title of the currently focused window.
  * **Fullscreen Status:** Reports whether any window on the desktop is currently in fullscreen mode.
  * **Fullscreen Window Title:** Retrieves the title of the specific window that is currently fullscreen (returns an empty string if no window is fullscreen).

## 🔌 D-Bus Service API

The extension registers a custom D-Bus service that can be queried by any desktop application.

| Parameter | Value |
| :--- | :--- |
| **Bus Name** | `org.gnome.Shell` |
| **Object Path** | `/org/gnome/Shell/Extensions/WindowQueryTool` |
| **Interface** | `org.gnome.Shell.Extensions.WindowQueryTool` |
| **Method** | `GetWindowInfo()` |
| **Return Type** | A single string (`s`) containing a JSON object. |

### D-Bus Method Response

The `GetWindowInfo` method returns a single JSON string with the following structure:

```json
{
    "focused_window_title": "The title of the active window",
    "is_any_window_fullscreen": true,
    "fullscreen_window_title": "The title of the specific fullscreen window"
}
```
