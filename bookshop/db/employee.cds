namespace employee.db;
using{managed} from'@sap/cds/common';
entity employee:managed{
  
   key EmployeeID : UUID;           
    firstName : String(50);     
    lastName : String(50);      
    email : String(100);    
    phoneNumber : String(12);                
    salary : Decimal(10,2);   
    department : String(50);    
}

