"use client";

import React from 'react';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import Link from 'next/link';
import { authClient } from "@/lib/auth-client"; //import the auth client
import { redirect } from 'next/navigation';
import { toast } from "@/components/ui/toast";


const SignUpPage = () => {
  const handleSubmit = async(e) => { 
    e.preventDefault();
    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());

    // console.log(user);
    const { data, error } = await authClient.signUp.email({
    ...user,
  });
  if (error) {
    console.error(error);
    toast.add({
      type: "error",
      description: "Error signing up: " + error.message,
    });
  } else {
    toast.add({
      type: "success",
      description: "Sign up successful! Please check your email to verify your account.",
    });
    redirect("/");    
  }
  }
  const handleGoogleSignIn = async () => {
      const resData = await authClient.signIn.social({
        provider: "google",
      })
      console.log('after google sign in resData:', resData);
    };
  

    return (
        <div className="bg-gray-100">
            <Card className="mx-auto w-full max-w-md my-20">
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit}>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Full Name</FieldLabel>
              <Input id="name" type="text" name="name" placeholder="John Doe" required />
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input
                id="email"
                type="email"
                name="email"
                placeholder="m@example.com"
                required
              />
              <FieldDescription>
                We&apos;ll use this to contact you. We will not share your email
                with anyone else.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input id="password" name="password" type="password" required />
              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="confirm-password">
                Confirm Password
              </FieldLabel>
              <Input id="confirm-password" name="confirm-password" type="password" required />
              <FieldDescription>Please confirm your password.</FieldDescription>
            </Field>
            <FieldGroup>
              <Field>
                <Button className="bg-emerald-800 hover:bg-emerald-700" type="submit">Create Account</Button>
                <Button variant="outline" type="button" onClick={handleGoogleSignIn}>
                  Sign in with Google
                </Button>
                <FieldDescription className="px-6 text-center">
                  Already have an account? <Link href="/sign-in">Sign in</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
            
        </div>
    );
};


export default SignUpPage;
