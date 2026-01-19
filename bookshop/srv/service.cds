namespace duke.db;


using{bike.db as db} from'../db/bike';
service riding{
    entity KTM as projection on db.bike;
}