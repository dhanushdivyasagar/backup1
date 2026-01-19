namespace bike.db;
using{managed} from'@sap/cds/common';
entity bike:managed{
    key Registrationno : String;
    ownername : String;
    owneraddress :Binary;
    bikename : String;
    model : Integer;
    fueltype : String;
}