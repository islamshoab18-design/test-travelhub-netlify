
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-12">
        <div className="mb-8 text-center">
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">
            Get in Touch
            </h1>
            <p className="text-muted-foreground mt-2 text-lg">
            We'd love to hear from you. Please fill out the form below.
            </p>
        </div>

        <div className="flex justify-center">
            <Card className="w-full max-w-lg">
                <CardHeader>
                    <CardTitle>Contact Form</CardTitle>
                    <CardDescription>
                        Please provide your details and message, and we'll get back to you as soon as possible.
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input id="name" placeholder="Your Name" />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" placeholder="you@example.com" />
                    </div>
                    <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" placeholder="Your message..." className="min-h-[120px]" />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button className="w-full">Send Message</Button>
                </CardFooter>
            </Card>
        </div>
    </div>
  );
}
