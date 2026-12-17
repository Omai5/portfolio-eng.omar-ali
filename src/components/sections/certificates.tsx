"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Calendar, Clock, ExternalLink } from "lucide-react";
import certificates, { Certificate } from "@/data/certificates";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";
import SectionWrapper from "../ui/section-wrapper";
import { Badge } from "../ui/badge";

const CertificatesSection = () => {
  return (
    <SectionWrapper
      id="certificates"
      className="max-w-6xl mx-auto px-4 md:px-8 py-20 md:min-h-[100dvh]"
    >
      <SectionHeader
        id="certificates"
        title="Certificates"
        desc="Courses I've completed to keep learning."
        className="mb-12 md:mb-20 mt-0"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert, index) => (
          <CertificateCard key={cert.id} cert={cert} index={index} />
        ))}
      </div>
    </SectionWrapper>
  );
};

const CertificateCard = ({
  cert,
  index,
}: {
  cert: Certificate;
  index: number;
}) => {
  return (
    <motion.a
      href={cert.file}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
      viewport={{ once: true, margin: "-50px" }}
      className={cn(
        "group flex flex-col overflow-hidden rounded-xl border border-border",
        "bg-card text-card-foreground shadow-sm",
        "hover:border-primary/30 hover:shadow-md transition-all duration-300"
      )}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white">
        <Image
          src={cert.image}
          alt={`${cert.title} certificate from ${cert.issuer}`}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-contain p-2 transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <Badge variant="secondary" className="w-fit gap-1.5 font-normal">
          <Award size={14} />
          {cert.issuer}
        </Badge>
        <h3 className="text-lg font-bold leading-snug tracking-tight">
          {cert.title}
        </h3>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar size={14} />
            {cert.date}
          </span>
          {cert.duration && (
            <span className="inline-flex items-center gap-1.5">
              <Clock size={14} />
              {cert.duration}
            </span>
          )}
        </div>
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/80 group-hover:text-foreground">
          View certificate
          <ExternalLink size={14} />
        </span>
      </div>
    </motion.a>
  );
};

export default CertificatesSection;
