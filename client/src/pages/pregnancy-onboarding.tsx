import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Heart, Baby, Calendar, ChevronRight } from "lucide-react";

export default function PregnancyOnboarding() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    dueDate: "",
    pregnancyType: "singleton",
    isHighRisk: false,
    previousPregnancies: 0,
    previousLiveBirths: 0,
    complications: [] as string[],
    bloodType: "",
    height: "",
    prePregnancyWeight: "",
    medicalConditions: [] as string[],
    medications: [] as string[],
    allergies: [] as string[],
    partnerInvolved: false,
  });

  const complicationOptions = [
    "Gestational Diabetes",
    "High Blood Pressure",
    "Preeclampsia",
    "Previous C-Section",
    "Previous Miscarriage",
    "Previous Preterm Birth",
    "None",
  ];

  const medicalConditionOptions = [
    "Diabetes",
    "Hypertension",
    "Thyroid Disorder",
    "Asthma",
    "Heart Condition",
    "Autoimmune Disorder",
    "None",
  ];

  const handleSubmit = async () => {
    if (!formData.dueDate) {
      toast({
        title: "Missing Information",
        description: "Please enter your due date",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/pregnancy-profile", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          ...formData,
          dueDate: new Date(formData.dueDate).toISOString(),
          complications: JSON.stringify(formData.complications),
          medicalConditions: JSON.stringify(formData.medicalConditions),
          medications: JSON.stringify(formData.medications),
          allergies: JSON.stringify(formData.allergies),
        }),
      });

      if (!response.ok) throw new Error("Failed to create profile");

      toast({
        title: "Welcome!",
        description: "Your pregnancy profile has been created.",
      });

      setLocation("/dashboard");
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create profile",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleArrayItem = (
    array: string[],
    item: string,
    field: "complications" | "medicalConditions" | "medications" | "allergies"
  ) => {
    const newArray = array.includes(item)
      ? array.filter((i) => i !== item)
      : [...array, item];
    setFormData({ ...formData, [field]: newArray });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-8 shadow-xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Heart className="h-10 w-10 text-pink-600" />
            <h1 className="text-3xl font-bold text-gray-900">HerHealth Hub</h1>
          </div>
          <p className="text-gray-600">
            Let's set up your pregnancy profile to personalize your experience
          </p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 w-16 rounded-full ${
                s <= step ? "bg-pink-600" : "bg-gray-200"
              }`}
            />
          ))}
        </div>

        {/* Step 1: Due Date & Basic Info */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="dueDate" className="text-lg font-semibold">
                When is your baby due? *
              </Label>
              <Input
                id="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={(e) =>
                  setFormData({ ...formData, dueDate: e.target.value })
                }
                className="mt-2 text-lg"
                min={new Date().toISOString().split("T")[0]}
              />
            </div>

            <div>
              <Label className="text-lg font-semibold">Pregnancy Type</Label>
              <RadioGroup
                value={formData.pregnancyType}
                onValueChange={(value) =>
                  setFormData({ ...formData, pregnancyType: value })
                }
                className="mt-2"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="singleton" id="singleton" />
                  <Label htmlFor="singleton">Single Baby</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="twins" id="twins" />
                  <Label htmlFor="twins">Twins</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="triplets" id="triplets" />
                  <Label htmlFor="triplets">Triplets or More</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="previousPregnancies">
                  Previous Pregnancies
                </Label>
                <Input
                  id="previousPregnancies"
                  type="number"
                  min="0"
                  value={formData.previousPregnancies}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      previousPregnancies: parseInt(e.target.value) || 0,
                    })
                  }
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="previousLiveBirths">Previous Live Births</Label>
                <Input
                  id="previousLiveBirths"
                  type="number"
                  min="0"
                  value={formData.previousLiveBirths}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      previousLiveBirths: parseInt(e.target.value) || 0,
                    })
                  }
                  className="mt-2"
                />
              </div>
            </div>

            <Button
              onClick={() => setStep(2)}
              className="w-full bg-pink-600 hover:bg-pink-700"
              disabled={!formData.dueDate}
            >
              Continue
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        )}

        {/* Step 2: Medical History */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <Label className="text-lg font-semibold">
                Pregnancy Complications (Check all that apply)
              </Label>
              <div className="mt-3 space-y-2">
                {complicationOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={option}
                      checked={formData.complications.includes(option)}
                      onCheckedChange={() =>
                        toggleArrayItem(
                          formData.complications,
                          option,
                          "complications"
                        )
                      }
                    />
                    <Label htmlFor={option} className="font-normal">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <Label className="text-lg font-semibold">
                Medical Conditions (Check all that apply)
              </Label>
              <div className="mt-3 space-y-2">
                {medicalConditionOptions.map((option) => (
                  <div key={option} className="flex items-center space-x-2">
                    <Checkbox
                      id={option}
                      checked={formData.medicalConditions.includes(option)}
                      onCheckedChange={() =>
                        toggleArrayItem(
                          formData.medicalConditions,
                          option,
                          "medicalConditions"
                        )
                      }
                    />
                    <Label htmlFor={option} className="font-normal">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4">
              <Button onClick={() => setStep(1)} variant="outline">
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="flex-1 bg-pink-600 hover:bg-pink-700"
              >
                Continue
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Physical Info */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="text"
                  value={formData.height}
                  onChange={(e) =>
                    setFormData({ ...formData, height: e.target.value })
                  }
                  placeholder="e.g., 165"
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="weight">Pre-Pregnancy Weight (kg)</Label>
                <Input
                  id="weight"
                  type="text"
                  value={formData.prePregnancyWeight}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      prePregnancyWeight: e.target.value,
                    })
                  }
                  placeholder="e.g., 65"
                  className="mt-2"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="bloodType">Blood Type (Optional)</Label>
              <Input
                id="bloodType"
                type="text"
                value={formData.bloodType}
                onChange={(e) =>
                  setFormData({ ...formData, bloodType: e.target.value })
                }
                placeholder="e.g., A+, O-, B+"
                className="mt-2"
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="partnerInvolved"
                checked={formData.partnerInvolved}
                onCheckedChange={(checked) =>
                  setFormData({
                    ...formData,
                    partnerInvolved: checked as boolean,
                  })
                }
              />
              <Label htmlFor="partnerInvolved" className="font-normal">
                I have a partner involved in this pregnancy
              </Label>
            </div>

            <div className="flex gap-4">
              <Button onClick={() => setStep(2)} variant="outline">
                Back
              </Button>
              <Button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex-1 bg-pink-600 hover:bg-pink-700"
              >
                {isSubmitting ? "Creating Profile..." : "Complete Setup"}
                <Baby className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
