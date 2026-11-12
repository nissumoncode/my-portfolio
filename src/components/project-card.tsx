import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import type { Project } from "@/data/types/types";
import { cn } from "@/lib/utils";

const thumbs = [
  "linear-gradient(135deg, #6a5bff 0%, #27d9f2 100%)",
  "linear-gradient(135deg, #3b2ec8 0%, #6a5bff 100%)",
  "linear-gradient(135deg, #0e7490 0%, #27d9f2 100%)",
  "linear-gradient(135deg, #4338ca 0%, #7e70ff 100%)",
  "linear-gradient(135deg, #155e75 0%, #0ea5e9 100%)",
  "linear-gradient(135deg, #5b21b6 0%, #6a5bff 100%)",
];

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const monogram = project.title
    .replace(/[^a-zA-Z]/g, "")
    .slice(0, 2)
    .toUpperCase();

  const githubUrls = Array.isArray(project.githubUrl)
    ? project.githubUrl
    : project.githubUrl
      ? [project.githubUrl]
      : [];

  return (
    <Card className="h-full gap-4 overflow-hidden py-0 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-primary/10">
      {/* Thumbnail */}
      <div
        className={cn("relative flex h-40 items-center justify-center")}
        style={{ background: thumbs[index % thumbs.length] }}
      >
        {project.screenshots[0] ? (
          <Image
            src={project.screenshots[0]}
            alt={`${project.title} screenshot`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <>
            <span className="text-4xl font-bold tracking-tight text-white/90">
              {monogram}
            </span>
            <span className="absolute bottom-2 right-3 rounded-full bg-black/30 px-2 py-0.5 text-[10px] font-medium text-white/85 backdrop-blur-sm">
              Thumbnail placeholder
            </span>
          </>
        )}

        {project.featured && (
          <Badge className="absolute top-3 left-3 bg-black/40 text-white backdrop-blur-sm">
            Featured
          </Badge>
        )}
      </div>

      <CardContent className="flex flex-1 flex-col gap-2.5 px-5">
        <Link
          href={`/projects/${project.id}`}
          className="text-lg font-semibold tracking-tight transition-colors hover:text-primary"
        >
          {project.title}
        </Link>

        <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {project.tagline}
        </p>

        <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.techStack.slice(0, 3).map((tech) => (
            <li key={tech}>
              <Badge variant="secondary" className="font-normal">
                {tech}
              </Badge>
            </li>
          ))}

          {project.techStack.length > 3 && (
            <li>
              <Badge variant="secondary" className="font-normal">
                +{project.techStack.length - 3}
              </Badge>
            </li>
          )}
        </ul>
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-3 px-5 pb-5">
        <Link
          href={`/projects/${project.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-transform hover:translate-x-1"
        >
          View case study
          <ArrowUpRightIcon className="size-4" />
        </Link>

        {githubUrls.length > 0 && (
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <SiGithub className="mr-2 size-4" />
                GitHub Repo
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>{project.title} Repositories</DialogTitle>
                <DialogDescription>
                  Choose a repository to explore the source code.
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-col gap-3">
                {githubUrls.map((url, i) => (
                  <Button key={url} variant="outline" asChild>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      <SiGithub className="mr-2 size-4" />
                      {githubUrls.length === 2
                        ? i === 0
                          ? "Client Repository"
                          : "Server Repository"
                        : "GitHub Repository"}
                      <ArrowUpRightIcon className="ml-auto size-4" />
                    </a>
                  </Button>
                ))}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </CardFooter>
    </Card>
  );
}
