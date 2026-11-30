import { NgModule, ModuleWithProviders, SkipSelf, Optional } from '@angular/core';
import { Configuration } from './configuration';
import { HttpClient } from '@angular/common/http';


import { AuditLogsService } from './api/auditLogs.service';
import { BatchesService } from './api/batches.service';
import { CapacitiesService } from './api/capacities.service';
import { EmailTemplatesService } from './api/emailTemplates.service';
import { FlexFieldsService } from './api/flexFields.service';
import { GroupVisitsService } from './api/groupVisits.service';
import { HostsService } from './api/hosts.service';
import { InvitesService } from './api/invites.service';
import { LocationsService } from './api/locations.service';
import { PackagesService } from './api/packages.service';
import { ParkingService } from './api/parking.service';
import { RegistrationsService } from './api/registrations.service';
import { ScreeningProvidersService } from './api/screeningProviders.service';
import { SigninsService } from './api/signins.service';
import { UsersService } from './api/users.service';
import { WatchlistsService } from './api/watchlists.service';

@NgModule({
  imports:      [],
  declarations: [],
  exports:      [],
  providers: [
    AuditLogsService,
    BatchesService,
    CapacitiesService,
    EmailTemplatesService,
    FlexFieldsService,
    GroupVisitsService,
    HostsService,
    InvitesService,
    LocationsService,
    PackagesService,
    ParkingService,
    RegistrationsService,
    ScreeningProvidersService,
    SigninsService,
    UsersService,
    WatchlistsService ]
})
export class ApiModule {
    public static forRoot(configurationFactory: () => Configuration): ModuleWithProviders {
        return {
            ngModule: ApiModule,
            providers: [ { provide: Configuration, useFactory: configurationFactory } ]
        };
    }

    constructor( @Optional() @SkipSelf() parentModule: ApiModule,
                 @Optional() http: HttpClient) {
        if (parentModule) {
            throw new Error('ApiModule is already loaded. Import in your base AppModule only.');
        }
        if (!http) {
            throw new Error('You need to import the HttpClientModule in your AppModule! \n' +
            'See also https://github.com/angular/angular/issues/20575');
        }
    }
}
