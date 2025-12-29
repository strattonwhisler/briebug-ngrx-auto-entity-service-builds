import { NgModule } from '@angular/core';
import { _provideAutoEntityService } from './ngrx-auto-entity-service.provider';
import * as i0 from "@angular/core";
export class NgrxAutoEntityServiceModule {
    /** @deprecated use {@link provideAutoEntityService} */
    static forRoot(config, deps) {
        return {
            ngModule: NgrxAutoEntityServiceModule,
            providers: _provideAutoEntityService(config, deps)
        };
    }
    /** @nocollapse */ static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgrxAutoEntityServiceModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    /** @nocollapse */ static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "17.3.2", ngImport: i0, type: NgrxAutoEntityServiceModule }); }
    /** @nocollapse */ static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgrxAutoEntityServiceModule }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "17.3.2", ngImport: i0, type: NgrxAutoEntityServiceModule, decorators: [{
            type: NgModule,
            args: [{}]
        }] });
//# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoibmdyeC1hdXRvLWVudGl0eS1zZXJ2aWNlLm1vZHVsZS5qcyIsInNvdXJjZVJvb3QiOiIiLCJzb3VyY2VzIjpbIi4uLy4uLy4uLy4uLy4uL3Byb2plY3RzL25ncngtYXV0by1lbnRpdHktc2VydmljZS9zcmMvbGliL25ncngtYXV0by1lbnRpdHktc2VydmljZS5tb2R1bGUudHMiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUEsT0FBTyxFQUF1QixRQUFRLEVBQUUsTUFBTSxlQUFlLENBQUM7QUFFOUQsT0FBTyxFQUFFLHlCQUF5QixFQUFFLE1BQU0scUNBQXFDLENBQUM7O0FBR2hGLE1BQU0sT0FBTywyQkFBMkI7SUFPdEMsdURBQXVEO0lBQ3ZELE1BQU0sQ0FBQyxPQUFPLENBQ1osTUFBaUUsRUFDakUsSUFBWTtRQUVaLE9BQU87WUFDTCxRQUFRLEVBQUUsMkJBQTJCO1lBQ3JDLFNBQVMsRUFBRSx5QkFBeUIsQ0FBQyxNQUFNLEVBQUUsSUFBSSxDQUFDO1NBQ25ELENBQUM7SUFDSixDQUFDO2lJQWhCVSwyQkFBMkI7a0lBQTNCLDJCQUEyQjtrSUFBM0IsMkJBQTJCOzsyRkFBM0IsMkJBQTJCO2tCQUR2QyxRQUFRO21CQUFDLEVBQUUiLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBNb2R1bGVXaXRoUHJvdmlkZXJzLCBOZ01vZHVsZSB9IGZyb20gJ0Bhbmd1bGFyL2NvcmUnO1xuaW1wb3J0IHsgQXV0b0VudGl0eVNlcnZpY2VDb25maWcgfSBmcm9tICcuL2NvbmZpZyc7XG5pbXBvcnQgeyBfcHJvdmlkZUF1dG9FbnRpdHlTZXJ2aWNlIH0gZnJvbSAnLi9uZ3J4LWF1dG8tZW50aXR5LXNlcnZpY2UucHJvdmlkZXInO1xuXG5ATmdNb2R1bGUoe30pXG5leHBvcnQgY2xhc3MgTmdyeEF1dG9FbnRpdHlTZXJ2aWNlTW9kdWxlIHtcbiAgLyoqIEBkZXByZWNhdGVkIHVzZSB7QGxpbmsgcHJvdmlkZUF1dG9FbnRpdHlTZXJ2aWNlfSAqL1xuICBzdGF0aWMgZm9yUm9vdChjb25maWc6IEF1dG9FbnRpdHlTZXJ2aWNlQ29uZmlnKTogTW9kdWxlV2l0aFByb3ZpZGVyczxOZ3J4QXV0b0VudGl0eVNlcnZpY2VNb2R1bGU+O1xuICAvKiogQGRlcHJlY2F0ZWQgdXNlIHtAbGluayBwcm92aWRlQXV0b0VudGl0eVNlcnZpY2V9ICovXG4gIHN0YXRpYyBmb3JSb290KGNvbmZpZzogKCkgPT4gQXV0b0VudGl0eVNlcnZpY2VDb25maWcpOiBNb2R1bGVXaXRoUHJvdmlkZXJzPE5ncnhBdXRvRW50aXR5U2VydmljZU1vZHVsZT47XG4gIC8qKiBAZGVwcmVjYXRlZCB1c2Uge0BsaW5rIHByb3ZpZGVBdXRvRW50aXR5U2VydmljZX0gKi9cbiAgc3RhdGljIGZvclJvb3QoY29uZmlnOiAoLi4uZGVwczogYW55W10pID0+IEF1dG9FbnRpdHlTZXJ2aWNlQ29uZmlnLCBkZXBzOiBhbnlbXSk6IE1vZHVsZVdpdGhQcm92aWRlcnM8TmdyeEF1dG9FbnRpdHlTZXJ2aWNlTW9kdWxlPjtcbiAgLyoqIEBkZXByZWNhdGVkIHVzZSB7QGxpbmsgcHJvdmlkZUF1dG9FbnRpdHlTZXJ2aWNlfSAqL1xuICBzdGF0aWMgZm9yUm9vdChcbiAgICBjb25maWc6IEF1dG9FbnRpdHlTZXJ2aWNlQ29uZmlnIHwgKCgpID0+IEF1dG9FbnRpdHlTZXJ2aWNlQ29uZmlnKSxcbiAgICBkZXBzPzogYW55W11cbiAgKTogTW9kdWxlV2l0aFByb3ZpZGVyczxOZ3J4QXV0b0VudGl0eVNlcnZpY2VNb2R1bGU+IHtcbiAgICByZXR1cm4ge1xuICAgICAgbmdNb2R1bGU6IE5ncnhBdXRvRW50aXR5U2VydmljZU1vZHVsZSxcbiAgICAgIHByb3ZpZGVyczogX3Byb3ZpZGVBdXRvRW50aXR5U2VydmljZShjb25maWcsIGRlcHMpXG4gICAgfTtcbiAgfVxufVxuIl19