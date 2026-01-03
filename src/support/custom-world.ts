import { IWorldOptions, setWorldConstructor, World } from '@cucumber/cucumber';
import * as messages from '@cucumber/messages';
import { BrowserContext, Page } from 'playwright';

export interface ICustomWorld extends World {
  context?: BrowserContext;
  page?: Page;
  debug: boolean;
  startTime?: Date;
  testName?: string;
  feature?: messages.Pickle;
}

export class CustomWorld extends World implements ICustomWorld {
  constructor(options: IWorldOptions) {
    super(options);
  }

  debug = false;
}

// telling Cucumber to use CustomWorld object as 'this'
setWorldConstructor(CustomWorld);
