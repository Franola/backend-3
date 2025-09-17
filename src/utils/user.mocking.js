import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt';

const generateUser = async () => {
    const hashedPassword = await bcrypt.hash('coder123', 10);
    
    return {
        first_name: faker.person.firstName(),
        last_name: faker.person.lastName(),
        email: faker.internet.email(),
        password: hashedPassword,
        role: faker.helpers.arrayElement(['user', 'admin']),
        pets: []
    };
};

const generateUsers = async (numUsers) => {
    const users = [];
    for (let i = 0; i < numUsers; i++) {
        const user = await generateUser();
        users.push(user);
    }
    return users;
};

export { generateUser, generateUsers };