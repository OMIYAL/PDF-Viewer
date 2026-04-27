import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('Ngo9BigBOggjHTQxAR8/V1JHaF1cXmhMYVFzWmFZfVhgd19HaFZSRGYuP1ZhSXxVdkFhXH9ddXBQQGlfWUN9XEE=');

import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));