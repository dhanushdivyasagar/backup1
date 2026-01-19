namespace bookshop.db;
using{managed} from'@sap/cds/common';
entity books:managed{
   
 key ID : Integer;       
    title : String(255);   
    author : String;        
    price : Decimal(9,2);            
    inStock : Boolean;
}