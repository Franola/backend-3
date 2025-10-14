import { expect } from "chai";
import supertest from "supertest";

const requester = supertest("http://localhost:8080")

describe("Testing Adoptme",function(){
    describe("Test de Pets", function(){
        let createdPetIds = [];
    
        beforeEach(async function(){
            // Se limpian los IDs creados antes de cada test
            createdPetIds = [];
        });
    
        afterEach(async function(){
            // Se limpian los datos de prueba después de cada test
            if (createdPetIds.length > 0) {
                for (const petId of createdPetIds) {
                    const deleteResponse = await requester.delete(`/api/pets/${petId}`);
                }
            }
        });

        it("El endpoint GET /api/pets debe retornar un array de mascotas", async function(){
            const response = await requester.get("/api/pets");
            expect(response.status).to.equal(200);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("success");
            expect(response.body.payload).to.be.an("array");
        });

        it("El endpoint GET /api/pets/:pid debe retornar una mascota por su ID", async function(){
            const responseAll = await requester.get("/api/pets");
            const pets = responseAll.body.payload;
            if(pets.length === 0) this.skip();
            const petId = pets[0]._id;

            const response = await requester.get(`/api/pets/${petId}`);
            expect(response.status).to.equal(200);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("success");
            expect(response.body.payload).to.be.an("object");
            expect(response.body.payload._id).to.equal(petId);
        });

        it("El endpoint GET /api/pets/:pid debe retornar 404 si la mascota no existe", async function(){
            const nonExistentId = "64b64c8f4f1a256e1c8e4d3a";
            const response = await requester.get(`/api/pets/${nonExistentId}`);
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
        });

        it("El endpoint POST /api/pets debe crear una nueva mascota", async function(){
            const newPet = {
                name: "Firulais",
                specie: "Perro",
                birthDate: "2020-05-01"
            };
            const response = await requester.post("/api/pets").send(newPet);
            createdPetIds.push(response.body.payload._id);

            expect(response.status).to.equal(200);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("success");
            expect(response.body.payload).to.be.an("object");
            expect(response.body.payload.name).to.equal(newPet.name);
            expect(response.body.payload.specie).to.equal(newPet.specie);
        });

        it("El endpoint POST /api/pets debe retornar 400 si faltan datos obligatorios", async function(){
            const incompletePet = {
                specie: "Gato"
            };
            const response = await requester.post("/api/pets").send(incompletePet);
            
            expect(response.status).to.equal(400);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
        });

        it("El endpoint PUT /api/pets/:pid debe actualizar una mascota existente", async function(){
            // Primero se crea una mascota para luego actualizarla
            const newPet = {
                name: "Pelusa",
                specie: "Gato",
                birthDate: "2020-05-01"
            };
            const insertResponse = await requester.post("/api/pets").send(newPet);
            expect(insertResponse.status).to.equal(200);
            const petId = insertResponse._body.payload._id;
            createdPetIds.push(petId.toString());

            // Verificar que la mascota existe antes de actualizar
            const verifyResponse = await requester.get(`/api/pets/${petId.toString()}`);
            expect(verifyResponse.status).to.equal(200);

            const updatedPet = {
                name: "Firulais",
                specie: "Perro",
                birthDate: "2020-05-01"
            };
            const responseUpdate = await requester.put(`/api/pets/${petId.toString()}`).send(updatedPet);
            const updatedPetId = responseUpdate._body.payload._id;
            
            expect(responseUpdate.status).to.equal(200);
            expect(responseUpdate._body).to.be.an("object");
            expect(responseUpdate._body.status).to.equal("success");
            expect(responseUpdate._body.payload).to.be.an("object");
            expect(updatedPetId.toString()).to.equal(petId.toString());
            expect(responseUpdate._body.payload.name).to.equal(updatedPet.name);
            expect(responseUpdate._body.payload.specie).to.equal(updatedPet.specie);
        });

        it("El endpoint DELETE /api/pets/:pid debe eliminar una mascota existente", async function(){
            // Primero se crea una mascota para luego eliminarla
            const newPet = {
                name: "Pelusa",
                specie: "Gato",
                birthDate: "2020-05-01"
            };
            const insertResponse = await requester.post("/api/pets").send(newPet);
            expect(insertResponse.status).to.equal(200);
            const petId = insertResponse.body.payload._id;

            const responseDelete = await requester.delete(`/api/pets/${petId}`);
            expect(responseDelete.status).to.equal(200);
            expect(responseDelete.body).to.be.an("object");
            expect(responseDelete.body.status).to.equal("success");
        });

        it("El endpoint DELETE /api/pets/:pid debe retornar 404 si la mascota no existe", async function(){
            const noExistentId = "64b64c8f4f1a256e1c8e4d3a";
            const response = await requester.delete(`/api/pets/${noExistentId}`);
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
        });
    });

    describe("Test de Users", function(){
        let createdUserIds = [];

        beforeEach(async function(){
            // Se limpian los IDs creados antes de cada test
            createdUserIds = [];
        });

        afterEach(async function(){
            // Se limpian los datos de prueba después de cada test
            if (createdUserIds.length > 0) {
                for (const userId of createdUserIds) {
                    await requester.delete(`/api/users/${userId}`);
                }
            }
        });

        it("El endpoint GET /api/users debe retornar un array de usuarios", async function(){
            const response = await requester.get("/api/users");
            expect(response.status).to.equal(200);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("success");
            expect(response.body.payload).to.be.an("array");
        });

        it("El endpoint GET /api/users/:uid debe retornar un usuario por su ID", async function(){
            const newUser = {
                first_name: "Juan",
                last_name: "Pérez",
                email: `test@example.com`,
                password: "password123"
            };
            
            const createResponse = await requester.post("/api/users").send(newUser);
            expect(createResponse.status).to.equal(201);
            const userId = createResponse.body.payload._id;
            createdUserIds.push(userId);

            // Obtener el usuario por ID
            const response = await requester.get(`/api/users/${userId}`);
            expect(response.status).to.equal(200);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("success");
            expect(response.body.payload).to.be.an("object");
            expect(response.body.payload._id).to.equal(userId);
            expect(response.body.payload.first_name).to.equal(newUser.first_name);
            expect(response.body.payload.last_name).to.equal(newUser.last_name);
            expect(response.body.payload.email).to.equal(newUser.email);
        });

        it("El endpoint GET /api/users/:uid debe retornar 404 si el usuario no existe", async function(){
            const nonExistentId = "64b64c8f4f1a256e1c8e4d3a";
            const response = await requester.get(`/api/users/${nonExistentId}`);
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
        });

        it("El endpoint POST /api/users debe crear un nuevo usuario", async function(){
            const newUser = {
                first_name: "María",
                last_name: "García",
                email: `test@example.com`,
                password: "Password123"
            };
            
            const response = await requester.post("/api/users").send(newUser);
            createdUserIds.push(response.body.payload._id);

            expect(response.status).to.equal(201);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("success");
            expect(response.body.payload).to.be.an("object");
            expect(response.body.payload.first_name).to.equal(newUser.first_name);
            expect(response.body.payload.last_name).to.equal(newUser.last_name);
            expect(response.body.payload.email).to.equal(newUser.email);
            expect(response.body.payload.role).to.equal("user");
            expect(response.body.payload._id).to.exist;
            expect(response.body.payload.createdAt).to.exist;
            expect(response.body.payload.updatedAt).to.exist;
            expect(response.body.payload.pets).to.be.an("array").that.is.empty;
        });

        it("El endpoint POST /api/users debe crear usuario con rol específico", async function(){
            const newUser = {
                first_name: "Admin",
                last_name: "Usuario",
                email: `test@example.com`,
                password: "adminPassword123",
                role: "admin"
            };
            
            const response = await requester.post("/api/users").send(newUser);
            createdUserIds.push(response.body.payload._id);
            
            expect(response.status).to.equal(201);
            expect(response.body.payload.role).to.equal("admin");
        });

        it("El endpoint POST /api/users debe retornar 400 si falta un campo requerido", async function(){
            const incompleteUser = {
                last_name: "García",
                email: `test@example.com`,
                password: "password123"
            };
            
            const response = await requester.post("/api/users").send(incompleteUser);
            expect(response.status).to.equal(400);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
        });

        it("El endpoint PUT /api/users/:uid debe actualizar un usuario existente", async function(){
            const newUser = {
                first_name: "Carlos",
                last_name: "López",
                email: `test@example.com`,
                password: "originalPassword"
            };
            
            const createResponse = await requester.post("/api/users").send(newUser);
            expect(createResponse.status).to.equal(201);
            const userId = createResponse.body.payload._id;
            createdUserIds.push(userId);

            // Actualizar el usuario
            const updatedUser = {
                first_name: "Carlos Actualizado",
                last_name: "López Modificado",
                email: `updated@example.com`,
                role: "admin"
            };

            const updateResponse = await requester.put(`/api/users/${userId}`).send(updatedUser);
            
            expect(updateResponse.status).to.equal(200);
            expect(updateResponse.body).to.be.an("object");
            expect(updateResponse.body.status).to.equal("success");
            expect(updateResponse.body.payload).to.be.an("object");
            expect(updateResponse.body.payload._id.toString()).to.equal(userId.toString());
            expect(updateResponse.body.payload.first_name).to.equal(updatedUser.first_name);
            expect(updateResponse.body.payload.last_name).to.equal(updatedUser.last_name);
            expect(updateResponse.body.payload.email).to.equal(updatedUser.email);
            expect(updateResponse.body.payload.role).to.equal(updatedUser.role);
        });

        it("El endpoint PUT /api/users/:uid debe actualizar solo los campos especificados", async function(){
            // Crear usuario
            const newUser = {
                first_name: "Ana",
                last_name: "Martínez",
                email: `test.partial.${Date.now()}@example.com`,
                password: "password123"
            };
            
            const createResponse = await requester.post("/api/users").send(newUser);
            expect(createResponse.status).to.equal(201);
            const userId = createResponse.body.payload._id;
            createdUserIds.push(userId);

            // Actualizar solo algunos campos
            const partialUpdate = {
                first_name: "Ana Actualizada"
            };

            const updateResponse = await requester.put(`/api/users/${userId}`).send(partialUpdate);
            
            expect(updateResponse.status).to.equal(200);
            expect(updateResponse.body.payload.first_name).to.equal(partialUpdate.first_name);
            expect(updateResponse.body.payload.last_name).to.equal(newUser.last_name);
            expect(updateResponse.body.payload.email).to.equal(newUser.email);
        });

        it("El endpoint PUT /api/users/:uid debe retornar 404 si el usuario no existe", async function(){
            const nonExistentId = "64b64c8f4f1a256e1c8e4d3a";
            const updateData = {
                first_name: "No existe"
            };
            
            const response = await requester.put(`/api/users/${nonExistentId}`).send(updateData);
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
        });

        it("El endpoint DELETE /api/users/:uid debe eliminar un usuario existente", async function(){
            const newUser = {
                first_name: "Usuario",
                last_name: "ParaEliminar",
                email: `test.delete@example.com`,
                password: "password123"
            };
            
            const createResponse = await requester.post("/api/users").send(newUser);
            expect(createResponse.status).to.equal(201);
            const userId = createResponse.body.payload._id;

            // Eliminar usuario
            const deleteResponse = await requester.delete(`/api/users/${userId}`);
            expect(deleteResponse.status).to.equal(200);
            expect(deleteResponse.body).to.be.an("object");
            expect(deleteResponse.body.status).to.equal("success");
        });

        it("El endpoint DELETE /api/users/:uid debe retornar 404 si el usuario no existe", async function(){
            const nonExistentId = "64b64c8f4f1a256e1c8e4d3a";
            
            const response = await requester.delete(`/api/users/${nonExistentId}`);
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
        });
    });

    describe("Test de Adoptions", function(){
        let createdUserIds = [];
        let createdPetIds = [];

        beforeEach(async function(){
            // Se limpian los IDs creados antes de cada test
            createdUserIds = [];
            createdPetIds = [];
        });

        afterEach(async function(){
            // Se limpian los datos de prueba después de cada test
            if (createdUserIds.length > 0) {
                for (const userId of createdUserIds) {
                    await requester.delete(`/api/users/${userId}`);
                }
            }
            if (createdPetIds.length > 0) {
                for (const petId of createdPetIds) {
                    await requester.delete(`/api/pets/${petId}`);
                }
            }
        });

        const createTestUser = async () => {
            const userData = {
                first_name: "Usuario",
                last_name: "Adoptante",
                email: `adopter${createdUserIds.length}@example.com`,
                password: "password123"
            };
            
            const response = await requester.post("/api/users").send(userData);
            expect(response.status).to.equal(201);
            const userId = response.body.payload._id;
            createdUserIds.push(userId);
            return { userId, userData };
        };

        const createTestPet = async () => {
            const petData = {
                name: `TestMascota`,
                specie: "Perro",
                birthDate: "2020-01-01"
            };
            
            const response = await requester.post("/api/pets").send(petData);
            expect(response.status).to.equal(200);
            const petId = response.body.payload._id;
            createdPetIds.push(petId);
            return { petId, petData };
        };

        it("El endpoint GET /api/adoptions debe retornar un array de adopciones", async function(){
            const response = await requester.get("/api/adoptions");
            expect(response.status).to.equal(200);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("success");
            expect(response.body.payload).to.be.an("array");
        });

        it("El endpoint GET /api/adoptions/:aid debe retornar una adopción por su ID", async function(){
            const { userId } = await createTestUser();
            const { petId } = await createTestPet();

            // Crear adopción
            const adoptionResponse = await requester.post(`/api/adoptions/${userId}/${petId}`);
            expect(adoptionResponse.status).to.equal(200);
            const adoptionId = adoptionResponse.body.payload._id;

            // Obtener la adopción específica por ID
            const response = await requester.get(`/api/adoptions/${adoptionId}`);
            expect(response.status).to.equal(200);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("success");
            expect(response.body.payload).to.be.an("object");
            expect(response.body.payload._id).to.equal(adoptionId);
            expect(response.body.payload.owner).to.exist;
            expect(response.body.payload.pet).to.exist;
        });

        it("El endpoint GET /api/adoptions/:aid debe retornar 404 si la adopción no existe", async function(){
            const nonExistentId = "64b64c8f4f1a256e1c8e4d3a";
            const response = await requester.get(`/api/adoptions/${nonExistentId}`);
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
        });

        it("El endpoint POST /api/adoptions/:uid/:pid debe crear una adopción exitosa", async function(){
            // Crear usuario y mascota
            const { userId } = await createTestUser();
            const { petId } = await createTestPet();

            // Crear adopción
            const adoptionResponse = await requester.post(`/api/adoptions/${userId}/${petId}`);
            expect(adoptionResponse.status).to.equal(200);
            expect(adoptionResponse.body).to.be.an("object");
            expect(adoptionResponse.body.status).to.equal("success");

            // Verificar que la mascota ahora está adoptada
            const petAfterResponse = await requester.get(`/api/pets/${petId}`);
            expect(petAfterResponse.body.payload.adopted).to.be.true;
            expect(petAfterResponse.body.payload.owner).to.equal(userId);

            // Verificar que el usuario tiene la mascota en su array de pets
            const userAfterResponse = await requester.get(`/api/users/${userId}`);
            expect(userAfterResponse.body.payload.pets).to.include(petId);
        });

        it("El endpoint POST /api/adoptions/:uid/:pid debe retornar 404 si el usuario no existe", async function(){
            // Crear solo mascota (sin usuario)
            const { petId } = await createTestPet();
            const nonExistentUserId = "64b64c8f4f1a256e1c8e4d3a";

            const response = await requester.post(`/api/adoptions/${nonExistentUserId}/${petId}`);
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
        });

        it("El endpoint POST /api/adoptions/:uid/:pid debe retornar 404 si la mascota no existe", async function(){
            // Crear solo usuario (sin mascota)
            const { userId } = await createTestUser();
            const nonExistentPetId = "64b64c8f4f1a256e1c8e4d3a";

            const response = await requester.post(`/api/adoptions/${userId}/${nonExistentPetId}`);
            expect(response.status).to.equal(404);
            expect(response.body).to.be.an("object");
            expect(response.body.status).to.equal("error");
            expect(response.body.error).to.equal("Mascota no encontrada");
        });

        it("El endpoint POST /api/adoptions/:uid/:pid debe retornar 400 si la mascota ya está adoptada", async function(){
            // Crear usuario y mascota
            const { userId: firstUserId } = await createTestUser();
            const { userId: secondUserId } = await createTestUser();
            const { petId } = await createTestPet();

            // Primera adopción (exitosa)
            const firstAdoptionResponse = await requester.post(`/api/adoptions/${firstUserId}/${petId}`);
            expect(firstAdoptionResponse.status).to.equal(200);

            // Intentar segunda adopción (debe fallar)
            const secondAdoptionResponse = await requester.post(`/api/adoptions/${secondUserId}/${petId}`);
            expect(secondAdoptionResponse.status).to.equal(400);
            expect(secondAdoptionResponse.body).to.be.an("object");
            expect(secondAdoptionResponse.body.status).to.equal("error");
        });

        it("El endpoint POST /api/adoptions/:uid/:pid debe permitir que un usuario adopte múltiples mascotas", async function(){
            // Crear un usuario y dos mascotas
            const { userId } = await createTestUser();
            const { petId: petId1 } = await createTestPet();
            const { petId: petId2 } = await createTestPet();

            // Adoptar primera mascota
            const adoption1Response = await requester.post(`/api/adoptions/${userId}/${petId1}`);
            expect(adoption1Response.status).to.equal(200);

            // Adoptar segunda mascota
            const adoption2Response = await requester.post(`/api/adoptions/${userId}/${petId2}`);
            expect(adoption2Response.status).to.equal(200);

            // Verificar que el usuario tiene ambas mascotas
            const userResponse = await requester.get(`/api/users/${userId}`);
            expect(userResponse.body.payload.pets).to.have.length(2);
            expect(userResponse.body.payload.pets).to.include(petId1);
            expect(userResponse.body.payload.pets).to.include(petId2);

            // Verificar que ambas mascotas están marcadas como adoptadas
            const pet1Response = await requester.get(`/api/pets/${petId1}`);
            const pet2Response = await requester.get(`/api/pets/${petId2}`);
            expect(pet1Response.body.payload.adopted).to.be.true;
            expect(pet2Response.body.payload.adopted).to.be.true;
        });
        
    });
});