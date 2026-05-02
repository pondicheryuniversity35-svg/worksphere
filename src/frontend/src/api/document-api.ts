import { createActor } from "@/backend";
import type { DocumentCategory as BEDocCategory } from "@/backend";
import type { Document } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

// ─── Mappers ──────────────────────────────────────────────────────────────────

type BackendDocument = import("@/backend").Document;

function mapDocument(d: BackendDocument): Document {
  const catMap: Record<string, Document["category"]> = {
    contract: "contract",
    policy: "policy",
    certificate: "certificate",
    idProof: "id_proof",
    taxForm: "other",
    other: "other",
  };
  const today = new Date().toISOString().split("T")[0];
  return {
    id: String(d.id),
    title: d.name,
    category: catMap[d.category] ?? "other",
    employeeId: d.employeeId != null ? String(d.employeeId) : undefined,
    fileUrl: d.asset.getDirectURL(),
    fileName: d.name,
    fileSize: 0,
    mimeType: "application/octet-stream",
    status: d.expiryDate && d.expiryDate < today ? "expired" : "active",
    expiryDate: d.expiryDate ?? undefined,
    uploadedBy: d.uploadedBy.toString(),
    createdAt: new Date(Number(d.uploadedAt) / 1_000_000).toISOString(),
  };
}

async function getCategoryEnum(
  category: Document["category"],
): Promise<BEDocCategory> {
  const { DocumentCategory } = await import("@/backend");
  const catMap: Record<string, BEDocCategory> = {
    contract: DocumentCategory.contract,
    policy: DocumentCategory.policy,
    certificate: DocumentCategory.certificate,
    id_proof: DocumentCategory.idProof,
    other: DocumentCategory.other,
    payslip: DocumentCategory.other,
    offer_letter: DocumentCategory.contract,
  };
  return catMap[category] ?? DocumentCategory.other;
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function useDocuments(employeeId?: string, category?: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Document[]>({
    queryKey: ["documents", employeeId, category],
    queryFn: async () => {
      if (!actor) return [];
      let raw: BackendDocument[];
      if (employeeId) {
        raw = await actor.getDocumentsByEmployee(BigInt(employeeId));
      } else if (category) {
        const beCat = await getCategoryEnum(category as Document["category"]);
        raw = await actor.getDocumentsByCategory(beCat);
      } else {
        raw = await actor.getCompanyWideDocuments();
      }
      return raw.map(mapDocument);
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useUploadDocument() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      description?: string;
      category: Document["category"];
      employeeId?: string;
      expiryDate?: string;
      file: File;
    }) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      const { ExternalBlob } = await import("@/backend");
      const beCat = await getCategoryEnum(data.category);
      const bytes = new Uint8Array(await data.file.arrayBuffer());
      const id = await actor.uploadDocument({
        name: data.name,
        description: data.description ?? "",
        category: beCat,
        employeeId: data.employeeId ? BigInt(data.employeeId) : undefined,
        expiryDate: data.expiryDate ?? undefined,
        asset: ExternalBlob.fromBytes(bytes),
      });
      return String(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["documents"] }),
  });
}

export function useDeleteDocument() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) {
        toast.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready",
        });
        throw new Error("Actor not ready");
      }
      await actor.deleteDocument(BigInt(id));
      return id;
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["documents"] }),
  });
}

export function useDocumentVersions(docId: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<import("@/backend").DocumentVersion[]>({
    queryKey: ["document-versions", docId],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getDocumentVersions(BigInt(docId));
    },
    enabled: !!actor && !isFetching && !!docId,
    staleTime: 5 * 60 * 1000,
  });
}

export function useExpiringDocuments(windowDays = 30) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Document[]>({
    queryKey: ["documents-expiring", windowDays],
    queryFn: async () => {
      if (!actor) return [];
      const today = new Date().toISOString().split("T")[0];
      const raw = await actor.getExpiringSoonDocuments(
        today,
        BigInt(windowDays),
      );
      return raw.map(mapDocument);
    },
    enabled: !!actor && !isFetching,
    staleTime: 10 * 60 * 1000,
  });
}
