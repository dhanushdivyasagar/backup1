namespace bookshop.srv;

using { bookshop.db } from '../db/book';
service Library {
    entity Library as projection on db.books;

    

}

