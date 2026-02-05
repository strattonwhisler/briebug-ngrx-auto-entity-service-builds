import * as i0 from '@angular/core';
import { ModuleWithProviders, EnvironmentProviders } from '@angular/core';
import { IEntityInfo, IAutoEntityService, EntityIdentity } from '@briebug/ngrx-auto-entity';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

interface EntityCriteria {
    parents?: EntityParent;
    query?: QueryCriteria;
    param?: string | number | string[] | number[];
    version?: number;
    retry?: boolean | RetryCriteria;
    [key: string]: unknown;
}
interface EntityParent {
    [key: string]: string | number;
}
interface RetryCriteria {
    delay?: number;
    maxRetries?: number;
}
interface QueryCriteria {
    [key: string]: string | number | string[] | number[];
}

type APIPrefixResolver = (operation: string, info: IEntityInfo, criteria: EntityCriteria) => string | Promise<string> | Observable<string>;
interface AutoEntityServiceConfig {
    /** API Host Endpoint. Entity url paths will be appended to the provided host.
     *
     * ## Example
     *
     * ```ts
     *
     *  // Import and set config
     *  NgrxAutoEntityServiceModule.forRoot({ host: 'http://localhost:3000/api' })
     *
     *  // Entity Declaration
     *  @Entity({ modelName: 'User', uriName: 'users' })
     *  export class User {
     *    @Key: id: string;
     *  }
     *
     *  // Build State
     *  export const {
     *    actions: { loadAll: loadAllUsers, load: loadUser }
     *  } = buildState(User)
     *
     *  // Applicaiton
     *  someEffect$ = createEffect(() => this.actions$.pipe(
     *    ofType(someAction),
     *    map(() => loadAllUsers()) // Will trigger HTTP GET 'http://localhost:3000/api/users'
     *  ))
     *
     *  someOtherEffect$ = createEffect(() => this.actions$.pipe(
     *    ofType(someAction),
     *    map(({ id }}) => loadUser({ keys: id })) // Will trigger HTTP GET 'http://localhost:3000/api/users/id'
     *  ))
     *
     *
     * ```
     */
    urlPrefix: string | APIPrefixResolver;
    defaultRetry?: RetryCriteria;
}

declare class NgrxAutoEntityServiceModule {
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

/**
 * Sets up providers for the auto-entity entity service.
 *
 * @usageNotes
 *
 * ### Providing Auto-Entity Service
 *
 * Basic example of using the Auto-Entity Entity Service with your entities:
 * ```
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     // …
 *     provideAutoEntityService({
 *       urlPrefix: 'https://example.com/api'
 *     }),
 *   ]
 * });
 * ```
 *
 * ### Dynamic configuration
 *
 * You can also provide the Auto-Entity Entity Service configuration dynamically:
 * ```
 * bootstrapApplication(AppComponent, {
 *   providers: [
 *     // …
 *     provideAutoEntityService(() => {
 *       const configService = inject(ConfigService);
 *       return {
 *         urlPrefix: configService.apiBaseUrl
 *       }
 *     })
 *   ]
 * });
 * ```
 *
 * @publicApi
 * @param config An Auto-Entity Entity Service configuration object or a function that returns an Auto-Entity Entity Service configuration object.
 * @returns A set of providers to set up an Auto-Entity Service.
 */
declare function provideAutoEntityService(config: AutoEntityServiceConfig | (() => AutoEntityServiceConfig)): EnvironmentProviders;

declare class EntityService implements IAutoEntityService<any> {
    private readonly http;
    private readonly config;
    /** @deprecated Use the empty constructor instead */
    constructor(http: HttpClient, config: AutoEntityServiceConfig);
    constructor();
    protected getUrlPrefix(operation: string, info: IEntityInfo, criteria?: EntityCriteria): Observable<string>;
    protected buildUrl(operation: string, info: IEntityInfo, criteria?: EntityCriteria, key?: string | number): Observable<string>;
    load(entityInfo: IEntityInfo, key: any, criteria?: EntityCriteria): Observable<any>;
    loadMany(entityInfo: IEntityInfo, criteria?: EntityCriteria): Observable<any[]>;
    loadAll(entityInfo: IEntityInfo, criteria?: EntityCriteria): Observable<any[]>;
    create(entityInfo: IEntityInfo, entity: any, criteria?: EntityCriteria, originalEntity?: any): Observable<any>;
    createMany(entityInfo: IEntityInfo, entities: any[], criteria?: any, originalEntities?: any[]): Observable<any[]>;
    update(entityInfo: IEntityInfo, entity: any, criteria?: EntityCriteria, originalEntity?: any): Observable<any>;
    updateMany(entityInfo: IEntityInfo, entities: any[], criteria?: any, originalEntities?: any[]): Observable<any[]>;
    replace(entityInfo: IEntityInfo, entity: any, criteria?: EntityCriteria, originalEntity?: any): Observable<any>;
    replaceMany(entityInfo: IEntityInfo, entities: any[], criteria?: any, originalEntities?: any[]): Observable<any[]>;
    delete(entityInfo: IEntityInfo, entity: any, criteria?: EntityCriteria, originalEntity?: any): Observable<any>;
    deleteMany(entityInfo: IEntityInfo, entities: any[], criteria?: any, originalEntities?: any[]): Observable<any[]>;
    deleteByKey(entityInfo: IEntityInfo, key: EntityIdentity, criteria?: EntityCriteria): Observable<EntityIdentity>;
    deleteManyByKeys(entityInfo: IEntityInfo, keys: EntityIdentity[], criteria?: any): Observable<any[]>;
    static ɵfac: i0.ɵɵFactoryDeclaration<EntityService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<EntityService>;
}

export { EntityService, NgrxAutoEntityServiceModule, provideAutoEntityService };
export type { APIPrefixResolver, AutoEntityServiceConfig, EntityCriteria, QueryCriteria, RetryCriteria };
