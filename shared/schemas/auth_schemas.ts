import zod from "zod";

export const registerUserSchema = zod
  .object({
    username: zod
      .string()
      .min(3, "Le nom d'utilisateur doit contenir au moins 3 caractères."),
    email: zod.email("Email invalide"),
    password: zod
      .string()
      .min(8, "Le mot de passe doit contenir au moins 8 caractères")
      .regex(
        /[a-z]/,
        "Le mot de passe doit contenir au moins une lettre minuscule"
      )
      .regex(
        /[A-Z]/,
        "Le mot de passe doit contenir au moins une lettre majuscule"
      )
      .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre")
      .regex(
        /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/,
        "Le mot de passe doit contenir au moins un caractère spécial"
      ),
    confirmPassword: zod.string(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"], // assigne l'erreur au champ confirmPassword
  });

export const loginUserSchema = zod.object({
  email: zod.string().email("Email invalide"),
  password: zod.string(),
});

export const refreshTokenBodySchema = zod.object({
  refreshToken: zod.string(),
});
