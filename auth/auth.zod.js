import { z } from "zod";

export const signupZod = z.object({ 
    name : z.string().min(3, "name must be at least 3 characters long."),
    email : z.email("invalid email address."),
    password : z.string().min(5, "password must be at least 5 characters long.")
});


export const signinZod = z.object({
    email : z.email("invalid email address."),
    password : z.string().min(5, "password must be at least 5 characters long.")
});

