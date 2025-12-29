import { APP_INITIALIZER, inject, makeEnvironmentProviders } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AUTO_ENTITY_CONFIG } from './config';
import { EntityService } from './entity.service';
import { noop } from 'rxjs';
/** @internal */
export function _assertHttpClientProvided() {
    const http = inject(HttpClient, { optional: true });
    if (http == null) {
        console.error("[NGRX-AES] ! No provider for HttpClient. Make sure `provideHttpClient()` is included in your application's providers.");
    }
    return noop;
}
/** @internal */
export function _provideAutoEntityService(config, deps) {
    const providers = [];
    if (typeof ngDevMode !== 'undefined' && ngDevMode) {
        providers.push({
            provide: APP_INITIALIZER,
            useFactory: _assertHttpClientProvided,
            multi: true
        });
    }
    return [
        ...providers,
        EntityService,
        typeof config === 'function'
            ? { provide: AUTO_ENTITY_CONFIG, useFactory: config, deps }
            : { provide: AUTO_ENTITY_CONFIG, useValue: config }
    ];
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
export function provideAutoEntityService(config) {
    return makeEnvironmentProviders(_provideAutoEntityService(config));
}
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibmdyeC1hdXRvLWVudGl0eS1zZXJ2aWNlLnByb3ZpZGVyLmpzIiwic291cmNlUm9vdCI6IiIsInNvdXJjZXMiOlsiLi4vLi4vLi4vLi4vLi4vcHJvamVjdHMvbmdyeC1hdXRvLWVudGl0eS1zZXJ2aWNlL3NyYy9saWIvbmdyeC1hdXRvLWVudGl0eS1zZXJ2aWNlLnByb3ZpZGVyLnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBLE9BQU8sRUFBRSxlQUFlLEVBQXdCLE1BQU0sRUFBRSx3QkFBd0IsRUFBWSxNQUFNLGVBQWUsQ0FBQztBQUNsSCxPQUFPLEVBQUUsVUFBVSxFQUFFLE1BQU0sc0JBQXNCLENBQUM7QUFDbEQsT0FBTyxFQUFFLGtCQUFrQixFQUEyQixNQUFNLFVBQVUsQ0FBQztBQUN2RSxPQUFPLEVBQUUsYUFBYSxFQUFFLE1BQU0sa0JBQWtCLENBQUM7QUFDakQsT0FBTyxFQUFFLElBQUksRUFBRSxNQUFNLE1BQU0sQ0FBQztBQUk1QixnQkFBZ0I7QUFDaEIsTUFBTSxVQUFVLHlCQUF5QjtJQUN2QyxNQUFNLElBQUksR0FBRyxNQUFNLENBQUMsVUFBVSxFQUFFLEVBQUUsUUFBUSxFQUFFLElBQUksRUFBRSxDQUFDLENBQUM7SUFDcEQsSUFBSSxJQUFJLElBQUksSUFBSSxFQUFFLENBQUM7UUFDakIsT0FBTyxDQUFDLEtBQUssQ0FBQyx1SEFBdUgsQ0FBQyxDQUFDO0lBQ3pJLENBQUM7SUFDRCxPQUFPLElBQUksQ0FBQztBQUNkLENBQUM7QUFFRCxnQkFBZ0I7QUFDaEIsTUFBTSxVQUFVLHlCQUF5QixDQUFDLE1BQWlFLEVBQUUsSUFBWTtJQUN2SCxNQUFNLFNBQVMsR0FBZSxFQUFFLENBQUM7SUFFakMsSUFBSSxPQUFPLFNBQVMsS0FBSyxXQUFXLElBQUksU0FBUyxFQUFFLENBQUM7UUFDbEQsU0FBUyxDQUFDLElBQUksQ0FBQztZQUNiLE9BQU8sRUFBRSxlQUFlO1lBQ3hCLFVBQVUsRUFBRSx5QkFBeUI7WUFDckMsS0FBSyxFQUFFLElBQUk7U0FDWixDQUFDLENBQUM7SUFDTCxDQUFDO0lBRUQsT0FBTztRQUNMLEdBQUcsU0FBUztRQUNaLGFBQWE7UUFDYixPQUFPLE1BQU0sS0FBSyxVQUFVO1lBQzFCLENBQUMsQ0FBQyxFQUFFLE9BQU8sRUFBRSxrQkFBa0IsRUFBRSxVQUFVLEVBQUUsTUFBTSxFQUFFLElBQUksRUFBRTtZQUMzRCxDQUFDLENBQUMsRUFBRSxPQUFPLEVBQUUsa0JBQWtCLEVBQUUsUUFBUSxFQUFFLE1BQU0sRUFBRTtLQUN0RCxDQUFDO0FBQ0osQ0FBQztBQUVEOzs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7R0F1Q0c7QUFDSCxNQUFNLFVBQVUsd0JBQXdCLENBQUMsTUFBaUU7SUFDeEcsT0FBTyx3QkFBd0IsQ0FBQyx5QkFBeUIsQ0FBQyxNQUFNLENBQUMsQ0FBQyxDQUFDO0FBQ3JFLENBQUMiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBBUFBfSU5JVElBTElaRVIsIEVudmlyb25tZW50UHJvdmlkZXJzLCBpbmplY3QsIG1ha2VFbnZpcm9ubWVudFByb3ZpZGVycywgUHJvdmlkZXIgfSBmcm9tICdAYW5ndWxhci9jb3JlJztcbmltcG9ydCB7IEh0dHBDbGllbnQgfSBmcm9tICdAYW5ndWxhci9jb21tb24vaHR0cCc7XG5pbXBvcnQgeyBBVVRPX0VOVElUWV9DT05GSUcsIEF1dG9FbnRpdHlTZXJ2aWNlQ29uZmlnIH0gZnJvbSAnLi9jb25maWcnO1xuaW1wb3J0IHsgRW50aXR5U2VydmljZSB9IGZyb20gJy4vZW50aXR5LnNlcnZpY2UnO1xuaW1wb3J0IHsgbm9vcCB9IGZyb20gJ3J4anMnO1xuXG5kZWNsYXJlIGNvbnN0IG5nRGV2TW9kZTogdW5rbm93bjtcblxuLyoqIEBpbnRlcm5hbCAqL1xuZXhwb3J0IGZ1bmN0aW9uIF9hc3NlcnRIdHRwQ2xpZW50UHJvdmlkZWQoKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IGh0dHAgPSBpbmplY3QoSHR0cENsaWVudCwgeyBvcHRpb25hbDogdHJ1ZSB9KTtcbiAgaWYgKGh0dHAgPT0gbnVsbCkge1xuICAgIGNvbnNvbGUuZXJyb3IoXCJbTkdSWC1BRVNdICEgTm8gcHJvdmlkZXIgZm9yIEh0dHBDbGllbnQuIE1ha2Ugc3VyZSBgcHJvdmlkZUh0dHBDbGllbnQoKWAgaXMgaW5jbHVkZWQgaW4geW91ciBhcHBsaWNhdGlvbidzIHByb3ZpZGVycy5cIik7XG4gIH1cbiAgcmV0dXJuIG5vb3A7XG59XG5cbi8qKiBAaW50ZXJuYWwgKi9cbmV4cG9ydCBmdW5jdGlvbiBfcHJvdmlkZUF1dG9FbnRpdHlTZXJ2aWNlKGNvbmZpZzogQXV0b0VudGl0eVNlcnZpY2VDb25maWcgfCAoKCkgPT4gQXV0b0VudGl0eVNlcnZpY2VDb25maWcpLCBkZXBzPzogYW55W10pOiBQcm92aWRlcltdIHtcbiAgY29uc3QgcHJvdmlkZXJzOiBQcm92aWRlcltdID0gW107XG5cbiAgaWYgKHR5cGVvZiBuZ0Rldk1vZGUgIT09ICd1bmRlZmluZWQnICYmIG5nRGV2TW9kZSkge1xuICAgIHByb3ZpZGVycy5wdXNoKHtcbiAgICAgIHByb3ZpZGU6IEFQUF9JTklUSUFMSVpFUixcbiAgICAgIHVzZUZhY3Rvcnk6IF9hc3NlcnRIdHRwQ2xpZW50UHJvdmlkZWQsXG4gICAgICBtdWx0aTogdHJ1ZVxuICAgIH0pO1xuICB9XG5cbiAgcmV0dXJuIFtcbiAgICAuLi5wcm92aWRlcnMsXG4gICAgRW50aXR5U2VydmljZSxcbiAgICB0eXBlb2YgY29uZmlnID09PSAnZnVuY3Rpb24nXG4gICAgICA/IHsgcHJvdmlkZTogQVVUT19FTlRJVFlfQ09ORklHLCB1c2VGYWN0b3J5OiBjb25maWcsIGRlcHMgfVxuICAgICAgOiB7IHByb3ZpZGU6IEFVVE9fRU5USVRZX0NPTkZJRywgdXNlVmFsdWU6IGNvbmZpZyB9XG4gIF07XG59XG5cbi8qKlxuICogU2V0cyB1cCBwcm92aWRlcnMgZm9yIHRoZSBhdXRvLWVudGl0eSBlbnRpdHkgc2VydmljZS5cbiAqXG4gKiBAdXNhZ2VOb3Rlc1xuICpcbiAqICMjIyBQcm92aWRpbmcgQXV0by1FbnRpdHkgU2VydmljZVxuICpcbiAqIEJhc2ljIGV4YW1wbGUgb2YgdXNpbmcgdGhlIEF1dG8tRW50aXR5IEVudGl0eSBTZXJ2aWNlIHdpdGggeW91ciBlbnRpdGllczpcbiAqIGBgYFxuICogYm9vdHN0cmFwQXBwbGljYXRpb24oQXBwQ29tcG9uZW50LCB7XG4gKiAgIHByb3ZpZGVyczogW1xuICogICAgIC8vIOKAplxuICogICAgIHByb3ZpZGVBdXRvRW50aXR5U2VydmljZSh7XG4gKiAgICAgICB1cmxQcmVmaXg6ICdodHRwczovL2V4YW1wbGUuY29tL2FwaSdcbiAqICAgICB9KSxcbiAqICAgXVxuICogfSk7XG4gKiBgYGBcbiAqXG4gKiAjIyMgRHluYW1pYyBjb25maWd1cmF0aW9uXG4gKlxuICogWW91IGNhbiBhbHNvIHByb3ZpZGUgdGhlIEF1dG8tRW50aXR5IEVudGl0eSBTZXJ2aWNlIGNvbmZpZ3VyYXRpb24gZHluYW1pY2FsbHk6XG4gKiBgYGBcbiAqIGJvb3RzdHJhcEFwcGxpY2F0aW9uKEFwcENvbXBvbmVudCwge1xuICogICBwcm92aWRlcnM6IFtcbiAqICAgICAvLyDigKZcbiAqICAgICBwcm92aWRlQXV0b0VudGl0eVNlcnZpY2UoKCkgPT4ge1xuICogICAgICAgY29uc3QgY29uZmlnU2VydmljZSA9IGluamVjdChDb25maWdTZXJ2aWNlKTtcbiAqICAgICAgIHJldHVybiB7XG4gKiAgICAgICAgIHVybFByZWZpeDogY29uZmlnU2VydmljZS5hcGlCYXNlVXJsXG4gKiAgICAgICB9XG4gKiAgICAgfSlcbiAqICAgXVxuICogfSk7XG4gKiBgYGBcbiAqXG4gKiBAcHVibGljQXBpXG4gKiBAcGFyYW0gY29uZmlnIEFuIEF1dG8tRW50aXR5IEVudGl0eSBTZXJ2aWNlIGNvbmZpZ3VyYXRpb24gb2JqZWN0IG9yIGEgZnVuY3Rpb24gdGhhdCByZXR1cm5zIGFuIEF1dG8tRW50aXR5IEVudGl0eSBTZXJ2aWNlIGNvbmZpZ3VyYXRpb24gb2JqZWN0LlxuICogQHJldHVybnMgQSBzZXQgb2YgcHJvdmlkZXJzIHRvIHNldCB1cCBhbiBBdXRvLUVudGl0eSBTZXJ2aWNlLlxuICovXG5leHBvcnQgZnVuY3Rpb24gcHJvdmlkZUF1dG9FbnRpdHlTZXJ2aWNlKGNvbmZpZzogQXV0b0VudGl0eVNlcnZpY2VDb25maWcgfCAoKCkgPT4gQXV0b0VudGl0eVNlcnZpY2VDb25maWcpKTogRW52aXJvbm1lbnRQcm92aWRlcnMge1xuICByZXR1cm4gbWFrZUVudmlyb25tZW50UHJvdmlkZXJzKF9wcm92aWRlQXV0b0VudGl0eVNlcnZpY2UoY29uZmlnKSk7XG59XG4iXX0=