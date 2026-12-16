/*

pages, hooks and contexts import from here ONLY.
pick where data comes from by changing this one line, then delete the other folders:

* './mock'      no backend, saved in the browser (default)
* './rest'      your own API (template-node / template-nest)
* './firebase'  Firebase Auth + Firestore
* './supabase'  Supabase Auth + Postgres

every provider exports the same two objects:
authService  { signUp({ email, password, username }), signIn({ email, password }), signOut(), getCurrentUser() }
itemsService { list(), get(id), create(data), update(id, data), remove(id) }

*/

export { authService, itemsService } from './mock';
