import * as React from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/Components/ui/button";
import {
    Command,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/Components/ui/command";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/Components/ui/popover";

export default function MemberCombobox({
    value,
    onChange,
    placeholder = "Pilih anggota...",
    disabled = false,
}) {
    const [open, setOpen] = React.useState(false);
    const [search, setSearch] = React.useState("");
    const [members, setMembers] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [selectedMember, setSelectedMember] = React.useState(null);
    const searchTimeoutRef = React.useRef(null);

    // Debounced search
    React.useEffect(() => {
        if (searchTimeoutRef.current) {
            clearTimeout(searchTimeoutRef.current);
        }

        if (search.length >= 2) {
            setLoading(true);
            searchTimeoutRef.current = setTimeout(() => {
                fetchMembers(search);
            }, 300); // 300ms debounce
        } else if (search.length === 0 && open) {
            // Load initial members when opened
            setLoading(true);
            fetchMembers("");
        }

        return () => {
            if (searchTimeoutRef.current) {
                clearTimeout(searchTimeoutRef.current);
            }
        };
    }, [search, open]);

    const fetchMembers = async (query) => {
        try {
            console.log("Fetching members with query:", query);
            const response = await fetch(
                route("admin.katekisasi.search-members", { search: query }),
            );
            const data = await response.json();
            console.log("Fetched members:", data.members);
            setMembers(data.members || []);
        } catch (error) {
            console.error("Error fetching members:", error);
            setMembers([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSelect = (member) => {
        console.log("MemberCombobox handleSelect:", member);
        setSelectedMember(member);
        setOpen(false);
        // Pass full member object instead of just ID
        onChange(member);
    };

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-full justify-between"
                    disabled={disabled}
                >
                    {selectedMember ? selectedMember.name : placeholder}
                    <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                <Command shouldFilter={false}>
                    <CommandInput
                        placeholder="Ketik nama lengkap..."
                        value={search}
                        onValueChange={setSearch}
                    />
                    <CommandList>
                        {loading ? (
                            <div className="py-6 text-center text-sm">
                                <span className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></span>
                                Mencari...
                            </div>
                        ) : (
                            <>
                                <CommandEmpty>
                                    {search.length >= 2
                                        ? "Tidak ada anggota ditemukan"
                                        : "Ketik minimal 2 huruf untuk mencari"}
                                </CommandEmpty>
                                <CommandGroup>
                                    {members.map((member) => (
                                        <CommandItem
                                            key={member.user_id}
                                            value={member.user_id.toString()}
                                            onSelect={() =>
                                                handleSelect(member)
                                            }
                                        >
                                            <Check
                                                className={cn(
                                                    "mr-2 h-4 w-4",
                                                    selectedMember?.user_id ===
                                                        member.user_id
                                                        ? "opacity-100"
                                                        : "opacity-0",
                                                )}
                                            />
                                            <div className="flex flex-col">
                                                <span className="font-medium">
                                                    {member.name}
                                                </span>
                                                <span className="text-xs text-slate-500">
                                                    {member.email}
                                                </span>
                                            </div>
                                        </CommandItem>
                                    ))}
                                </CommandGroup>
                            </>
                        )}
                    </CommandList>
                </Command>
            </PopoverContent>
        </Popover>
    );
}
