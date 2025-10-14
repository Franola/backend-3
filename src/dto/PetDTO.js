export class PetDTO {
    constructor(pet) {
        this.name = pet.name;
        this.specie = pet.specie;
        this.image = pet.image;
        this.birthDate = pet.birthDate;
        this.adopted = false;
    }
}