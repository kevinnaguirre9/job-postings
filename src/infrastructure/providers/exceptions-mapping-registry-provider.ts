import { MapperRegistryFactory } from '#infrastructure/http/exceptions/registry';
import type { ApplicationService } from '@adonisjs/core/types';
import { MapperRegistry } from "http-problem-details-mapper";

export default class ExceptionsMappingRegistryProvider {
  
  constructor(protected app: ApplicationService) {}

  /**
   * Register bindings to the container
   */
  register() {
    this.app.container.singleton(MapperRegistry, () => {
      return MapperRegistryFactory.create();
    });
  }

  /**
   * The container bindings have booted
   */
  async boot() {}

  /**
   * The application has been booted
   */
  async start() {}

  /**
   * The process has been started
   */
  async ready() {}

  /**
   * Preparing to shutdown the app
   */
  async shutdown() {}
}