interface User{
    id: number;
    name:string;
    email?: string;
    role: 'admin'|'editor'| 'viewer';
}

function greetUser(user: User):string{

    return `Bonjour ${user.name} , ${user.role}`;

}

const u: User = {id: 1, name:'Jean', role:'admin'};

console.log(greetUser(u));