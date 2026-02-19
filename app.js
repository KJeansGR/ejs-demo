import express from 'express';

const app = express();

//set the view engine
app.set('view engine', 'ejs');

const PORT = 3002;
const users = [];

app.get('/', (req,res) =>{
    let user = {
        name: 'name',
        age: 100,
        color: 'color',
        food: 'food',
        grade: 2.5,
        hobbies: ['hobby 1', 'hobby 2', 'hobby 3'],
        courses: ['class 1', 'class 2', 'class 3']
    };
    users.push(user);
    res.render(`home`, {users});
});

app.listen(PORT, () =>{
    console.log(`Server is running on port:  LocalHost${PORT}`);
});