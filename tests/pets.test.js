import Pet from "../src/dao/petsDAO.js";
import PetModel from "../src/dao/models/pet.model.js";
import mongoose from "mongoose";
import { expect } from "chai";
import dotenv from "dotenv";

dotenv.config();
const URL_MONGO = process.env.MONGO_URI;

mongoose.connect(URL_MONGO, {
    dbName: "CoderApp",
}).then(() => { 
    console.log("Conectado a la base de datos MongoDB");
}).catch((error) => {
    console.error("Error al conectar a la base de datos:", error);
});


describe("Testing Pet dao", function(){
    let createdPetIds = [];
    
    before(function(){
        this.pets = new Pet()
    })

    beforeEach(async function(){
        // Se limpian los IDs creados antes de cada test
        createdPetIds = [];
    });

    afterEach(async function(){
        // Se limpian los datos de prueba después de cada test
        if (createdPetIds.length > 0) {
            await PetModel.deleteMany({ _id: { $in: createdPetIds } });
        }
    });

    describe("get() method", function(){
        it("El dao debe poder obtener los mascotas en forma de arraglo", async function(){
            const result = await this.pets.get()
            expect(result).to.be.an("array")
        })

        it("Debe obtener mascotas con parámetros de filtro", async function(){
            const testPet = {
                name: "TestDog",
                specie: "Perro",
                birthDate: new Date("2020-01-01"),
                adopted: false
            };
            
            const savedPet = await this.pets.save(testPet);
            createdPetIds.push(savedPet._id);

            const result = await this.pets.get({ specie: "Perro" });
            expect(result).to.be.an("array");
            expect(result.length).to.be.at.least(1);
            expect(result.some(pet => pet.name === "TestDog")).to.be.true;
        });

        it("Debe retornar array vacío cuando no hay mascotas que coincidan", async function(){
            const result = await this.pets.get({ specie: "Especie_No_Existente" });
            expect(result).to.be.an("array");
            expect(result.length).to.equal(0);
        });
    });

    describe("save() method", function(){
        it("El Dao debe agregar correctamente un elemento a la base de datos",async function(){
            const pet = {
                name: "Bobi",
                specie: "Perro",
                birthDate: "2018-04-26"
            }

            const result = await this.pets.save(pet);
            createdPetIds.push(result._id);
            
            expect(result.name).to.equal(pet.name);
            expect(result.specie).to.equal(pet.specie);
            expect(result._id).to.exist;
            expect(result.adopted).to.be.false;
            expect(result.createdAt).to.exist;
            expect(result.updatedAt).to.exist;
        })

        it("Debe crear mascota con todos los campos opcionales", async function(){
            const pet = {
                name: "Luna",
                specie: "Gato",
                birthDate: new Date("2019-08-15"),
                adopted: true,
                image: "luna.jpg"
            };
            
            const result = await this.pets.save(pet);
            createdPetIds.push(result._id);
            
            expect(result.name).to.equal(pet.name);
            expect(result.specie).to.equal(pet.specie);
            expect(result.adopted).to.be.true;
            expect(result.image).to.equal(pet.image);
        });

        it("Debe fallar al crear mascota sin campos requeridos", async function(){
            const incompletePet = {
                name: "TestIncompleto"
            };
            
            try {
                await this.pets.save(incompletePet);
                expect.fail("Debería haber lanzado un error");
            } catch (error) {
                expect(error).to.exist;
            }
        });
    });

    describe("getBy() method", function(){
        it("Debe obtener una mascota específica por ID", async function(){
            const testPet = {
                name: "TestPet",
                specie: "Gato",
                birthDate: new Date("2021-06-10")
            };
            
            const savedPet = await this.pets.save(testPet);
            createdPetIds.push(savedPet._id);

            // Buscar por ID
            const result = await this.pets.getBy({ _id: savedPet._id });
            expect(result).to.exist;
            expect(result.name).to.equal("TestPet");
            expect(result.specie).to.equal("Gato");
            expect(result._id.toString()).to.equal(savedPet._id.toString());
        });

        it("Debe obtener una mascota por nombre", async function(){
            const testPet = {
                name: "TestPetByName",
                specie: "Hamster",
                birthDate: new Date("2022-03-12")
            };
            
            const savedPet = await this.pets.save(testPet);
            createdPetIds.push(savedPet._id);

            const result = await this.pets.getBy({ name: "TestPetByName" });
            expect(result).to.exist;
            expect(result.name).to.equal("TestPetByName");
            expect(result.specie).to.equal("Hamster");
        });

        it("Debe obtener una mascota por especie", async function(){
            const testPet = {
                name: "TestPetBySpecie",
                specie: "Iguana",
                birthDate: new Date("2020-11-25")
            };
            
            const savedPet = await this.pets.save(testPet);
            createdPetIds.push(savedPet._id);

            const result = await this.pets.getBy({ specie: "Iguana" });
            expect(result).to.exist;
            expect(result.specie).to.equal("Iguana");
        });

        it("Debe retornar null cuando no encuentra la mascota", async function(){
            const result = await this.pets.getBy({ name: "NoExistente" });
            expect(result).to.be.null;
        });
    });

    describe("update() method", function(){
        it("Debe actualizar correctamente los datos de una mascota", async function(){
            const testPet = {
                name: "UpdateTest",
                specie: "Perro",
                birthDate: new Date("2020-05-15"),
                adopted: false
            };
            
            const savedPet = await this.pets.save(testPet);
            createdPetIds.push(savedPet._id);

            // Actualizar datos
            const updateData = {
                name: "UpdatedName",
                adopted: true,
                image: "updated-image.jpg"
            };

            const updateResult = await this.pets.update(savedPet._id, updateData);
            
            // Verificar que el resultado de la actualización existe
            expect(updateResult).to.exist;

            // Obtener la mascota actualizada para verificar los cambios
            const updatedPet = await this.pets.getBy({ _id: savedPet._id });
            expect(updatedPet.name).to.equal("UpdatedName");
            expect(updatedPet.adopted).to.be.true;
            expect(updatedPet.image).to.equal("updated-image.jpg");
            expect(updatedPet.specie).to.equal("Perro");
        });

        it("Debe retornar null cuando intenta actualizar una mascota inexistente", async function(){
            const fakeId = new mongoose.Types.ObjectId();
            const result = await this.pets.update(fakeId, { name: "NoExiste" });
            expect(result).to.be.null;
        });
    });

    describe("delete() method", function(){
        it("Debe eliminar correctamente una mascota por ID", async function(){
            const testPet = {
                name: "DeleteTest",
                specie: "Reptil",
                birthDate: new Date("2021-09-12")
            };
            
            const savedPet = await this.pets.save(testPet);

            // Se verifica que exista antes de eliminar
            let foundPet = await this.pets.getBy({ _id: savedPet._id });
            expect(foundPet).to.exist;

            // Eliminar mascota
            const deleteResult = await this.pets.delete(savedPet._id);
            expect(deleteResult).to.exist;
            expect(deleteResult._id.toString()).to.equal(savedPet._id.toString());

            // Se verifica que ya no exista
            foundPet = await this.pets.getBy({ _id: savedPet._id });
            expect(foundPet).to.be.null;
        });

        it("Debe retornar null cuando intenta eliminar una mascota inexistente", async function(){
            const fakeId = new mongoose.Types.ObjectId();
            const result = await this.pets.delete(fakeId);
            expect(result).to.be.null;
        });
    });

    describe("Error Handling Tests", function(){
        it("Debe manejar errores al crear mascota con datos inválidos", async function(){
            const invalidPet = {
                name: "",
                specie: "Perro",
                birthDate: "fecha-inválida"
            };
            
            try {
                await this.pets.save(invalidPet);
                expect.fail("Debería haber lanzado un error por datos inválidos");
            } catch (error) {
                expect(error).to.exist;
                expect(error.name).to.equal("ValidationError");
            }
        });

        it("Debe manejar errores con IDs inválidos en getBy", async function(){
            try {
                await this.pets.getBy({ _id: "id-inválido" });
                expect.fail("Debería haber lanzado un error por ID inválido");
            } catch (error) {
                expect(error).to.exist;
            }
        });

        it("Debe manejar errores con IDs inválidos en update", async function(){
            try {
                await this.pets.update("id-inválido", { name: "Test" });
                expect.fail("Debería haber lanzado un error por ID inválido");
            } catch (error) {
                expect(error).to.exist;
            }
        });

        it("Debe manejar errores con IDs inválidos en delete", async function(){
            try {
                await this.pets.delete("id-inválido");
                expect.fail("Debería haber lanzado un error por ID inválido");
            } catch (error) {
                expect(error).to.exist;
            }
        });
    });
});