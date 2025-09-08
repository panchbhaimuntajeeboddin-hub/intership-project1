import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "../lib/queryClient";
import { useAuth } from "../hooks/use-auth";

const profileSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  location: z.string().min(1, "Location is required"),
  university: z.string().min(1, "University is required"),
  degree: z.string().min(1, "Degree is required"),
  major: z.string().min(1, "Major is required"),
  expectedGraduation: z.string().min(1, "Expected graduation is required"),
  workMode: z.enum(["physical", "remote", "hybrid"], {
    required_error: "Please select a work mode",
  }),
  interests: z.array(z.string()).min(1, "Please select at least one interest"),
  skills: z.string().min(1, "Skills are required"),
});

type ProfileFormData = z.infer<typeof profileSchema>;

const interestOptions = [
  "Software Development",
  "Data Science",
  "Marketing",
  "Design",
  "Finance",
  "Operations",
  "Product Management",
  "Sales",
  "Human Resources",
  "Business Analysis",
  "Consulting",
  "Research"
];

export default function Profile() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: user?.firstName || "",
      lastName: user?.lastName || "",
      email: user?.email || "",
      phone: user?.phone || "",
      location: user?.location || "",
      university: user?.university || "",
      degree: user?.degree || "",
      major: user?.major || "",
      expectedGraduation: user?.expectedGraduation || "",
      workMode: user?.workMode as "physical" | "remote" | "hybrid" || undefined,
      interests: user?.interests || [],
      skills: user?.skills || "",
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: async (data: ProfileFormData) => {
      const response = await apiRequest('PUT', '/api/profile', data);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/auth/me'] });
      toast({
        title: t("common.success"),
        description: "Profile updated successfully!",
      });
      setLocation('/dashboard');
    },
    onError: (error: any) => {
      toast({
        title: t("common.error"),
        description: error.message || "Failed to update profile",
        variant: "destructive",
      });
    },
  });

  const handleInterestChange = (interest: string, checked: boolean) => {
    let newInterests;
    if (checked) {
      newInterests = [...selectedInterests, interest];
    } else {
      newInterests = selectedInterests.filter(i => i !== interest);
    }
    setSelectedInterests(newInterests);
    form.setValue('interests', newInterests);
  };

  const onSubmit = (data: ProfileFormData) => {
    updateProfileMutation.mutate(data);
  };

  return (
    <div className="min-h-screen bg-muted/30 py-12 pt-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            {t("profile.title")}
          </h1>
          <p className="text-xl text-muted-foreground">
            {t("profile.subtitle")}
          </p>
        </div>

        <Card>
          <CardContent className="p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                {/* Personal Information */}
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-6">
                    {t("profile.personal")}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("auth.firstName")}</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your first name" 
                              {...field} 
                              data-testid="input-first-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("auth.lastName")}</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your last name" 
                              {...field} 
                              data-testid="input-last-name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("auth.email")}</FormLabel>
                          <FormControl>
                            <Input 
                              type="email" 
                              placeholder="your.email@example.com" 
                              {...field} 
                              data-testid="input-email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("profile.phone")}</FormLabel>
                          <FormControl>
                            <Input 
                              type="tel" 
                              placeholder="+1 (555) 123-4567" 
                              {...field} 
                              data-testid="input-phone"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="location"
                      render={({ field }) => (
                        <FormItem className="md:col-span-2">
                          <FormLabel>{t("profile.location")}</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="City, State/Country" 
                              {...field} 
                              data-testid="input-location"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Education */}
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-6">
                    {t("profile.education")}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="university"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("profile.university")}</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="Enter your institution name" 
                              {...field} 
                              data-testid="input-university"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="degree"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("profile.degree")}</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl>
                              <SelectTrigger data-testid="select-degree">
                                <SelectValue placeholder="Select your degree" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                              <SelectItem value="master">Master's Degree</SelectItem>
                              <SelectItem value="phd">PhD</SelectItem>
                              <SelectItem value="associate">Associate Degree</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="major"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("profile.major")}</FormLabel>
                          <FormControl>
                            <Input 
                              placeholder="e.g., Computer Science, Marketing" 
                              {...field} 
                              data-testid="input-major"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="expectedGraduation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("profile.graduation")}</FormLabel>
                          <FormControl>
                            <Input 
                              type="month" 
                              {...field} 
                              data-testid="input-graduation"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Internship Preferences */}
                <div>
                  <h3 className="text-xl font-semibold text-card-foreground mb-6">
                    {t("profile.preferences")}
                  </h3>
                  <div className="space-y-6">
                    <FormField
                      control={form.control}
                      name="workMode"
                      render={({ field }) => (
                        <FormItem className="space-y-3">
                          <FormLabel>{t("profile.workMode")}</FormLabel>
                          <FormControl>
                            <RadioGroup
                              onValueChange={field.onChange}
                              value={field.value}
                              className="grid grid-cols-3 gap-4"
                              data-testid="radio-work-mode"
                            >
                              <div className="flex items-center space-x-2 p-4 border border-input rounded-lg">
                                <RadioGroupItem value="physical" id="physical" />
                                <Label htmlFor="physical">Physical</Label>
                              </div>
                              <div className="flex items-center space-x-2 p-4 border border-input rounded-lg">
                                <RadioGroupItem value="remote" id="remote" />
                                <Label htmlFor="remote">Remote</Label>
                              </div>
                              <div className="flex items-center space-x-2 p-4 border border-input rounded-lg">
                                <RadioGroupItem value="hybrid" id="hybrid" />
                                <Label htmlFor="hybrid">Hybrid</Label>
                              </div>
                            </RadioGroup>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="interests"
                      render={() => (
                        <FormItem>
                          <FormLabel>{t("profile.interests")}</FormLabel>
                          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {interestOptions.map((interest) => (
                              <div key={interest} className="flex items-center space-x-2">
                                <Checkbox
                                  id={interest}
                                  checked={selectedInterests.includes(interest)}
                                  onCheckedChange={(checked) => 
                                    handleInterestChange(interest, checked as boolean)
                                  }
                                  data-testid={`checkbox-interest-${interest.toLowerCase().replace(' ', '-')}`}
                                />
                                <Label 
                                  htmlFor={interest} 
                                  className="text-sm font-normal cursor-pointer"
                                >
                                  {interest}
                                </Label>
                              </div>
                            ))}
                          </div>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="skills"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t("profile.skills")}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="List your technical and soft skills (e.g., Python, JavaScript, Leadership, Communication)"
                              className="min-h-[100px]"
                              {...field}
                              data-testid="textarea-skills"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={updateProfileMutation.isPending}
                    data-testid="button-complete-profile"
                  >
                    {updateProfileMutation.isPending 
                      ? t("common.loading") 
                      : t("profile.complete")
                    }
                  </Button>
                </div>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
