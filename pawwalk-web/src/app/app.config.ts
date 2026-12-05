import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { en_US, provideNzI18n } from 'ng-zorro-antd/i18n';
import { provideNzIcons } from 'ng-zorro-antd/icon';
import {
  CheckCircleFill,
  CheckOutline,
  CloseCircleFill,
  CloseOutline,
  DoubleLeftOutline,
  DoubleRightOutline,
  DownOutline,
  ExclamationCircleFill,
  EyeInvisibleOutline,
  EyeOutline,
  InfoCircleFill,
  LeftOutline,
  LoadingOutline,
  RightOutline,
  SearchOutline,
} from '@ant-design/icons-angular/icons';
import { routes } from './app.routes';
import { provideFirebaseAuth } from './core/firebase/firebase.providers';
import { authTokenInterceptor } from './core/interceptors/auth-token.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
    ),
    provideHttpClient(withFetch(), withInterceptors([authTokenInterceptor])),
    provideFirebaseAuth(),
    provideNzI18n(en_US),
    provideNzIcons([
      CheckCircleFill,
      CheckOutline,
      CloseCircleFill,
      CloseOutline,
      DoubleLeftOutline,
      DoubleRightOutline,
      DownOutline,
      ExclamationCircleFill,
      EyeInvisibleOutline,
      EyeOutline,
      InfoCircleFill,
      LeftOutline,
      LoadingOutline,
      RightOutline,
      SearchOutline,
    ]),
  ],
};
