"use client";

import React from 'react';
import { cn } from "cn"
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
import { createAuthClient } from "better-auth/client";
import { redirect } from 'next/navigation';
import { toast } from "@/components/ui/toast"


const SignInPage = () => {
  const handleSubmit = async(e) => { 
      e.preventDefault();
      const formData = new FormData(e.target);
      const user = Object.fromEntries(formData.entries());
  
      // console.log(user);
      const { data, error } = await authClient.signIn.email({
      ...user,
    });
    if (error) {
      console.error(error);
      toast.add({
        type: "error",
        description: "Error signing in: " + error.message,
      });
    } else {
      toast.add({
        type: "success",
        description: "Sign in successful!",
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
          <div className={cn("flex flex-col gap-6")} >
      <Card className="mx-auto w-full max-w-md my-40">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
            Enter your email below to login to your account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="m@example.com"
                    required
                  />
              </Field>
              <Field>
                <div className="flex items-center">
                  <FieldLabel htmlFor="password">Password</FieldLabel>                  
                </div>
                <Input id="password" type="password" name="password" required />
              </Field>
              <Field>
                <Button className="bg-emerald-800 hover:bg-emerald-700" type="submit">Login</Button>
                <Button onClick={handleGoogleSignIn} variant="outline" type="button">
                  Login with Google
                </Button>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link href="/sign-up">Sign up</Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
        </div>
    );
};

export default SignInPage;