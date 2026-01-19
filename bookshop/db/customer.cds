namespace customer.db;
using{managed} from'@sap/cds/common';
entity bank:managed {
 
    key CustomerID : UUID;            
    firstName : String(50);      
    lastName : String(50);      
    email : String(100);     
    phoneNumber : String(12);      
    address : String(255);     
    city : String(50);      
    postalCode : String(10);      
    country : String(50);      
}


