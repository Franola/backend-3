import { faker } from '@faker-js/faker';

const generatePet = () => {
    return {
        name: faker.person.firstName(),
        specie: faker.animal.type(),
        birthDate: faker.date.birthdate(),
        adopted: faker.datatype.boolean(),
        image: faker.image.avatar()
    };
};

const generatePets = (numPets) => {
    const pets = [];
    for (let i = 0; i < numPets; i++) {
        pets.push(generatePet());
    }
    return pets;
};

export { generatePet, generatePets };