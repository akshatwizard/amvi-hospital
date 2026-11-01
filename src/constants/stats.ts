// Factual figures only. Patient-number and "successful surgeries" counters were
// removed for the NMC ethical advertising guidelines (6 Oct 2026).
import { UserRound, Building2, Clock } from "lucide-react"
import { Stat } from "@/types/stat"

export const stats: Stat[] = [
    { icon: UserRound, value: 20, suffix: "+", label: "Years of Experience" },
    { icon: Building2, value: 2, suffix: "", label: "Branches in Hyderabad" },
    { icon: Clock, value: 24, suffix: "/7", label: "Care at both branches" },
]