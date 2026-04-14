Types & Interfaces — Modéliser un utilisateur

Déclare une interface `User` avec les champs `id` (number), `name` (string), `email` (string) et `role` qui ne peut valoir que `'admin'` | `'editor'` | `'viewer'`. 
Crée ensuite une fonction `greetUser(user: User): string` qui retourne `"Bonjour, [name] ([role])"`.