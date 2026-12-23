// Entry point. The page is complete without it: this adds behaviour only.
import { initDialogs } from './dialogs.js';
import { initNavigation } from './navigation.js';
import { initPreferences } from './preferences.js';
import { initWidgets } from './widgets.js';

initPreferences();
initNavigation();
initDialogs();
initWidgets();
