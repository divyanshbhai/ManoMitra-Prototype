import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { educationalResources } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function ResourcesPage() {
  return (
    <main className="flex flex-1 flex-col gap-6 p-4 md:gap-8 md:p-6 lg:p-8">
      <div className="flex items-center">
        <h1 className="font-headline text-3xl font-semibold">Educational Resources</h1>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {educationalResources.map((resource) => {
          const placeholder = PlaceHolderImages.find(p => p.id === resource.imageId);
          const imageUrl = placeholder?.imageUrl ?? "https://picsum.photos/seed/1/600/400";
          const imageHint = placeholder?.imageHint ?? "space technology";

          return (
            <Card key={resource.id} className="flex flex-col overflow-hidden hover:border-accent transition-colors">
              <div className="aspect-video overflow-hidden">
                <Image
                  src={imageUrl}
                  alt={resource.title}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover transition-transform hover:scale-105"
                  data-ai-hint={imageHint}
                />
              </div>
              <CardHeader>
                <Badge variant="secondary" className="w-fit mb-2">{resource.category}</Badge>
                <CardTitle>{resource.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{resource.description}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </main>
  );
}
