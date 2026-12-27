import { NextFunction, Request, Response } from "express";
import { body, query, ValidationChain, validationResult } from "express-validator";

export const validate = (validations: ValidationChain[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    for (let validation of validations) {
      const result = await validation.run(req);
      if (!result.isEmpty()) {
        // On continue : toutes les erreurs sont renvoyées ensemble
      }
    }
    const errors = validationResult(req);
    if (errors.isEmpty()) {
      return next();
    }
    // Log des erreurs de validation côté serveur pour le débogage
    console.error(`[${new Date().toISOString()}] --- Erreurs de validation API:`, JSON.stringify(errors.array()));
    return res.status(422).json({ errors: errors.array() });
  };
};

export const loginValidator = [
  body("email").trim().isEmail().withMessage("Email is required"),
  body("password")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password should contain atleast 6 characters"),
];

export const signupValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  ...loginValidator,
];

export const changePasswordValidator = [
  body("currentPassword").notEmpty().withMessage("L'ancien mot de passe est requis."),
  body("newPassword")
    .isLength({ min: 6 })
    .withMessage("Le nouveau mot de passe doit contenir au moins 6 caractères."),
];

export const chatCompletionValidator = [
  body("message").notEmpty().withMessage("Message  is required"),
];

// Validateurs pour les articles
export const getArticlesValidator = [
  query('page')
    .optional() // 'page' est optionnel
    .isInt({ min: 1 }) // Doit être un entier supérieur ou égal à 1
    .withMessage('Le numéro de page doit être un entier positif.')
    .toInt(), // Convertit en entier
  query('limit')
    .optional() // 'limit' est optionnel
    .isInt({ min: 1 }) // Doit être un entier supérieur ou égal à 1
    .withMessage('La limite doit être un entier positif.')
    .toInt(), // Convertit en entier
  query('category')
    .optional() // 'category' est optionnel
    .isString() // Doit être une chaîne
    .trim() // Enlève les espaces
    .escape() // Échappe les caractères HTML pour la sécurité
    .withMessage('La catégorie doit être une chaîne de caractères.'),
  query('search')
    .optional() // 'search' est optionnel
    .isString() // Doit être une chaîne
    .trim() // Enlève les espaces
    .escape() // Échappe les caractères HTML
    .withMessage('Le terme de recherche doit être une chaîne de caractères.')
];