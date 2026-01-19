namespace customer.db;


using{customer.db as db} from'../db/customer';
service Transaction{
    entity HDFC as projection on db.bank;
}