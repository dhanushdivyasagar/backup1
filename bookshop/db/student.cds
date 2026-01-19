namespace student.db;
using{managed} from'@sap/cds/common';
entity students:managed{
    
  key StudentID : UUID;           
    firstName : String(50);     
    lastName : String(50); 
    phoneNumber : String(12);          
    email : String(100);                 
    grade : Integer;        
    cgpa : Decimal(3,2);    
}

