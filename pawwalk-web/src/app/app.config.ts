import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { provideNzIcons } from 'ng-zorro-antd/icon';
import {
  CheckOutline,
  CloseCircleFill,
  CloseOutline,
  DownOutline,
  EyeInvisibleOutline,
  EyeOutline,
  LoadingOutline,
  SearchOutline,
} from '@ant-design/icons-angular/icons';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    provideHttpClient(withFetch()),
    provideNzI18n(en_US),
    provideNzIcons([
      CheckOutline,
      CloseCircleFill,
      CloseOutline,
      DownOutline,
      EyeInvisibleOutline,
      EyeOutline,
      LoadingOutline,
      SearchOutline,
    ]),
  ],
};
