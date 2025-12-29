import { ModuleWithProviders } from '@angular/core';
import { AutoEntityServiceConfig } from './config';
import * as i0 from "@angular/core";
export declare class NgrxAutoEntityServiceModule {
    /** @deprecated use {@link provideAutoEntityService} */
    static forRoot(config: AutoEntityServiceConfig): ModuleWithProviders<NgrxAutoEntityServiceModule>;
    /** @deprecated use {@link provideAutoEntityService} */
    static forRoot(config: () => AutoEntityServiceConfig): ModuleWithProviders<NgrxAutoEntityServiceModule>;
    /** @deprecated use {@link provideAutoEntityService} */
    static forRoot(config: (...deps: any[]) => AutoEntityServiceConfig, deps: any[]): ModuleWithProviders<NgrxAutoEntityServiceModule>;
    static ɵfac: i0.ɵɵFactoryDeclaration<NgrxAutoEntityServiceModule, never>;
    static ɵmod: i0.ɵɵNgModuleDeclaration<NgrxAutoEntityServiceModule, never, never, never>;
    static ɵinj: i0.ɵɵInjectorDeclaration<NgrxAutoEntityServiceModule>;
}
