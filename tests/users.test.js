import User from "../src/dao/usersDAO.js";
import UserModel from "../src/dao/models/user.model.js";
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


describe("Testing User dao", function(){
    let createdUserIds = [];
    
    before(function(){
        this.users = new User()
    })

    beforeEach(async function(){
        // Se limpian los IDs creados antes de cada test
        createdUserIds = [];
    });

    afterEach(async function(){
        // Se limpian los datos de prueba después de cada test
        if (createdUserIds.length > 0) {
            await UserModel.deleteMany({ _id: { $in: createdUserIds } });
        }
    });

    describe("get() method", function(){
        it("El dao debe poder obtener los usuarios en forma de arreglo", async function(){
            const result = await this.users.get()
            expect(result).to.be.an("array")
        })

        it("Debe obtener usuarios con parámetros de filtro", async function(){
            const testUser = {
                first_name: "TestUser",
                last_name: "Example",
                email: "testuser@example.com",
                password: "securepassword"
            };

            const savedUser = await this.users.save(testUser);
            createdUserIds.push(savedUser._id);

            const result = await this.users.get({ email: "testuser@example.com" });
            expect(result).to.be.an("array");
            expect(result.length).to.be.at.least(1);
            expect(result.some(user => user.first_name === "TestUser")).to.be.true;
        });

        it("Debe retornar array vacío cuando no hay usuarios que coincidan", async function(){
            const result = await this.users.get({ email: "noexiste@example.com" });
            expect(result).to.be.an("array");
            expect(result.length).to.equal(0);
        });
    });

    describe("save() method", function(){
        it("El Dao debe agregar correctamente un elemento a la base de datos",async function(){
            const user = {
                first_name: "TestUser",
                last_name: "Example",
                email: "testuser@example.com",
                password: "securepassword"
            }

            const result = await this.users.save(user);
            createdUserIds.push(result._id);

            expect(result.first_name).to.equal(user.first_name);
            expect(result.last_name).to.equal(user.last_name);
            expect(result.email).to.equal(user.email);
            expect(result.password).to.equal(user.password);
            expect(result._id).to.exist;
            expect(result.createdAt).to.exist;
            expect(result.updatedAt).to.exist;
        })

        it("Debe crear un usuario con todos los campos opcionales", async function(){
            const user = {
                first_name: "TestUser",
                last_name: "Example",
                email: "testuser@example.com",
                password: "securepassword",
                role: "admin",
                pets: []
            }

            const result = await this.users.save(user);
            createdUserIds.push(result._id);

            expect(result.first_name).to.equal(user.first_name);
            expect(result.last_name).to.equal(user.last_name);
            expect(result.email).to.equal(user.email);
            expect(result.password).to.equal(user.password);
            expect(result.role).to.equal(user.role);
            expect(result.pets).to.deep.equal(user.pets);
            expect(result.image).to.equal(user.image);
        });

        it("Debe fallar al crear usuario sin campos requeridos", async function(){
            const incompleteUser = {
                first_name: "TestIncompleto"
            };
            
            try {
                await this.users.save(incompleteUser);
                expect.fail("Debería haber lanzado un error");
            } catch (error) {
                expect(error).to.exist;
            }
        });
    });

    describe("getBy() method", function(){
        it("Debe obtener una usuario específica por ID", async function(){
            const testUser = {
                first_name: "TestUser",
                last_name: "Example",
                email: "testuser@example.com",
                password: "securepassword"
            };

            const savedUser = await this.users.save(testUser);
            createdUserIds.push(savedUser._id);

            // Buscar por ID
            const result = await this.users.getBy({ _id: savedUser._id });
            expect(result).to.exist;
            expect(result.first_name).to.equal("TestUser");
            expect(result.last_name).to.equal("Example");
            expect(result.email).to.equal("testuser@example.com");
            expect(result.password).to.equal("securepassword");
            expect(result._id.toString()).to.equal(savedUser._id.toString());
        });

        it("Debe obtener una usuario por nombre", async function(){
            const testUser = {
                first_name: "TestUserByName",
                last_name: "Example",
                email: "testuser@example.com",
                password: "securepassword"
            };

            const savedUser = await this.users.save(testUser);
            createdUserIds.push(savedUser._id);

            const result = await this.users.getBy({ first_name: "TestUserByName" });
            expect(result).to.exist;
            expect(result.first_name).to.equal("TestUserByName");
            expect(result.last_name).to.equal("Example");
            expect(result.email).to.equal("testuser@example.com");
            expect(result.password).to.equal("securepassword");
        });

        it("Debe obtener un usuario por rol", async function(){
            const testUser = {
                first_name: "TestUserByRole",
                last_name: "Example",
                email: "testuser@example.com",
                password: "securepassword",
                role: "admin"
            };

            const savedUser = await this.users.save(testUser);
            createdUserIds.push(savedUser._id);

            const result = await this.users.getBy({ role: "admin" });
            expect(result).to.exist;
            expect(result.role).to.equal("admin");
        });

        it("Debe retornar null cuando no encuentra la usuario", async function(){
            const result = await this.users.getBy({ first_name: "NoExistente" });
            expect(result).to.be.null;
        });
    });

    describe("update() method", function(){
        it("Debe actualizar correctamente los datos de un usuario", async function(){
            const testUser = {
                first_name: "UpdateTest",
                last_name: "Example",
                email: "testuser@example.com",
                password: "securepassword"
            };

            const savedUser = await this.users.save(testUser);
            createdUserIds.push(savedUser._id);

            // Actualizar datos
            const updateData = {
                first_name: "UpdatedName",
                last_name: "ExampleUpdated",
                email: "testuserUpdated@example.com",
                password: "securepasswordUpdated"
            };
            const updateResult = await this.users.update(savedUser._id, updateData);

            // Verificar que el resultado de la actualización existe
            expect(updateResult).to.exist;

            // Obtener la usuario actualizada para verificar los cambios
            const updatedUser = await this.users.getBy({ _id: savedUser._id });
            expect(updatedUser.first_name).to.equal("UpdatedName");
            expect(updatedUser.last_name).to.equal("ExampleUpdated");
            expect(updatedUser.email).to.equal("testuserUpdated@example.com");
            expect(updatedUser.password).to.equal("securepasswordUpdated");
        });

        it("Debe retornar null cuando intenta actualizar una usuario inexistente", async function(){
            const fakeId = new mongoose.Types.ObjectId();
            const result = await this.users.update(fakeId, { name: "NoExiste" });
            expect(result).to.be.null;
        });
    });

    describe("delete() method", function(){
        it("Debe eliminar correctamente una usuario por ID", async function(){
            const testUser = {
                first_name: "DeleteTest",
                last_name: "Example",
                email: "testuser@example.com",
                password: "securepassword"
            };

            const savedUser = await this.users.save(testUser);

            // Se verifica que exista antes de eliminar
            let foundUser = await this.users.getBy({ _id: savedUser._id });
            expect(foundUser).to.exist;

            // Eliminar usuario
            const deleteResult = await this.users.delete(savedUser._id);
            expect(deleteResult).to.exist;
            expect(deleteResult._id.toString()).to.equal(savedUser._id.toString());

            // Se verifica que ya no exista
            foundUser = await this.users.getBy({ _id: savedUser._id });
            expect(foundUser).to.be.null;
        });

        it("Debe retornar null cuando intenta eliminar una usuario inexistente", async function(){
            const fakeId = new mongoose.Types.ObjectId();
            const result = await this.users.delete(fakeId);
            expect(result).to.be.null;
        });
    });

    describe("Error Handling Tests", function(){
        it("Debe manejar errores al crear usuario con datos inválidos", async function(){
            const invalidUser = {
                first_name: "",
                last_name: "Perez",
                email: "",
                password: "123"
            };
            
            try {
                await this.users.save(invalidUser);
                expect.fail("Debería haber lanzado un error por datos inválidos");
            } catch (error) {
                expect(error).to.exist;
                expect(error.name).to.equal("ValidationError");
            }
        });

        it("Debe manejar errores con IDs inválidos en getBy", async function(){
            try {
                await this.users.getBy({ _id: "id-inválido" });
                expect.fail("Debería haber lanzado un error por ID inválido");
            } catch (error) {
                expect(error).to.exist;
            }
        });

        it("Debe manejar errores con IDs inválidos en update", async function(){
            try {
                await this.users.update("id-inválido", { name: "Test" });
                expect.fail("Debería haber lanzado un error por ID inválido");
            } catch (error) {
                expect(error).to.exist;
            }
        });

        it("Debe manejar errores con IDs inválidos en delete", async function(){
            try {
                await this.users.delete("id-inválido");
                expect.fail("Debería haber lanzado un error por ID inválido");
            } catch (error) {
                expect(error).to.exist;
            }
        });
    });
});