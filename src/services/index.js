import UserDAO from "../dao/usersDAO.js";
import PetDAO from "../dao/petsDAO.js";
import AdoptionDAO from "../dao/adoptionDAO.js";

import UserRepository from "../repository/UserRepository.js";
import PetRepository from "../repository/PetRepository.js";
import AdoptionRepository from "../repository/AdoptionRepository.js";

export const usersService = new UserRepository(new UserDAO());
export const petsService = new PetRepository(new PetDAO());
export const adoptionsService = new AdoptionRepository(new AdoptionDAO());
