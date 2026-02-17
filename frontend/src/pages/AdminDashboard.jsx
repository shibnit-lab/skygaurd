import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import {
    Shield,
    Users,
    Search,
    Upload,
    Shuffle,
    LogOut,
    Settings,
    Eye,
    Mail,
    Phone,
    Building,
    Filter,
    X,
    FileText,
    AlertCircle,
    CheckCircle,
    Clock,
    Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { api } from "@/lib/api";
import logoIcon from "@/assets/logo-icon.png";

const mockEmployees = [
    {
        id: "AI-2024-0892",
        fullName: "John Doe",
        email: "john.doe@aviation.com",
        phone: "+91 98765 43210",
        designation: "Pilot",
        agency: "Air India",
        department: "Flight Operations",
        bloodGroup: "O+",
        status: "compliant",
    },
    {
        id: "SG-2024-1245",
        fullName: "Sarah Connor",
        email: "sarah.c@spicejet.com",
        phone: "+91 87654 32109",
        designation: "Co-Pilot",
        agency: "SpiceJet",
        department: "Flight Operations",
        bloodGroup: "A+",
        status: "compliant",
    },
    {
        id: "IG-2024-0567",
        fullName: "Rajesh Kumar",
        email: "rajesh.k@indigo.com",
        phone: "+91 76543 21098",
        designation: "Ground Staff",
        agency: "IndiGo",
        department: "Ground Operations",
        bloodGroup: "B+",
        status: "pending",
    },
    {
        id: "AI-2024-1892",
        fullName: "Priya Sharma",
        email: "priya.s@aviation.com",
        phone: "+91 65432 10987",
        designation: "Flight Engineer",
        agency: "Air India",
        department: "Engineering",
        bloodGroup: "AB+",
        status: "compliant",
    },
    {
        id: "VT-2024-0234",
        fullName: "Mike Wilson",
        email: "mike.w@vistaraair.com",
        phone: "+91 54321 09876",
        designation: "Security Officer",
        agency: "Vistara",
        department: "Security",
        bloodGroup: "O-",
        status: "flagged",
    },
];

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [employees] = useState(mockEmployees);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterDesignation, setFilterDesignation] = useState("");
    const [filterAgency, setFilterAgency] = useState("");
    const [selectedEmployee, setSelectedEmployee] = useState(null);
    const [showRandomPicker, setShowRandomPicker] = useState(false);
    const [randomlySelected, setRandomlySelected] = useState(null);
    const [isAnimating, setIsAnimating] = useState(false);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [isSendingEmail, setIsSendingEmail] = useState(false);
    const filteredEmployees = employees.filter((emp) => {
        const matchesSearch =
            emp.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
            emp.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesDesignation =
            !filterDesignation || emp.designation === filterDesignation;
        const matchesAgency = !filterAgency || emp.agency === filterAgency;
        return matchesSearch && matchesDesignation && matchesAgency;
    });

    const uniqueDesignations = [...new Set(employees.map((e) => e.designation))];
    const uniqueAgencies = [...new Set(employees.map((e) => e.agency))];

    const handleRandomSelection = () => {
        setIsAnimating(true);
        setRandomlySelected(null);

        // Shuffle animation
        let count = 0;
        const interval = setInterval(() => {
            const randomIndex = Math.floor(Math.random() * employees.length);
            setRandomlySelected(employees[randomIndex]);
            count++;
            if (count > 15) {
                clearInterval(interval);
                setIsAnimating(false);
                const finalIndex = Math.floor(Math.random() * employees.length);
                setRandomlySelected(employees[finalIndex]);
                toast.success("Random selection complete!");
            }
        }, 100);
    };

    const handleSendNotification = async (employee) => {
        const targetEmployee = employee || randomlySelected;
        if (!targetEmployee) return;

        setIsSendingEmail(true);
        try {
            const data = await api.post('/notifications/send', {
                employeeName: targetEmployee.fullName,
                employeeEmail: targetEmployee.email,
                designation: targetEmployee.designation,
                agency: targetEmployee.agency,
            });

            if (data?.success) {
                toast.success(
                    `Email notification sent to ${targetEmployee.fullName} for blood test scheduling`
                );
            } else {
                throw new Error(data?.error || 'Failed to send email');
            }
        } catch (error) {
            console.error('Error sending notification:', error);
            toast.error(`Failed to send email: ${error.message}`);
        } finally {
            setIsSendingEmail(false);
        }
    };

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.name.endsWith(".doc") || file.name.endsWith(".docx")) {
                setUploadedFile(file.name);
                toast.success(`File "${file.name}" uploaded successfully`);
            } else {
                toast.error("Please upload a Word document (.doc or .docx)");
            }
        }
    };

    const getStatusBadge = (status) => {
        switch (status) {
            case "compliant":
                return (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-success/20 text-success">
                        <CheckCircle className="w-3 h-3" /> Compliant
                    </span>
                );
            case "pending":
                return (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-warning/20 text-warning">
                        <Clock className="w-3 h-3" /> Pending
                    </span>
                );
            case "flagged":
                return (
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs bg-destructive/20 text-destructive">
                        <AlertCircle className="w-3 h-3" /> Flagged
                    </span>
                );
        }
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="bg-card border-b border-border sticky top-0 z-50">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <div
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={() => navigate("/")}
                    >
                        <img src={logoIcon} alt="Logo" className="w-10 h-10" />
                        <div className="hidden sm:block">
                            <span className="font-semibold text-lg">AWSS</span>
                            <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-accent/20 text-accent font-medium">
                                Admin
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon">
                            <Settings className="w-5 h-5" />
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                                toast.success("Logged out successfully");
                                navigate("/login");
                            }}
                        >
                            <LogOut className="w-4 h-4 mr-2" />
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-6 py-8">
                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
                >
                    <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Total Employees</p>
                                    <p className="text-3xl font-bold">{employees.length}</p>
                                </div>
                                <Users className="w-10 h-10 text-primary/50" />
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-success/10 to-success/5 border-success/20">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Compliant</p>
                                    <p className="text-3xl font-bold text-success">
                                        {employees.filter((e) => e.status === "compliant").length}
                                    </p>
                                </div>
                                <CheckCircle className="w-10 h-10 text-success/50" />
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-warning/10 to-warning/5 border-warning/20">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Pending</p>
                                    <p className="text-3xl font-bold text-warning">
                                        {employees.filter((e) => e.status === "pending").length}
                                    </p>
                                </div>
                                <Clock className="w-10 h-10 text-warning/50" />
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-gradient-to-br from-destructive/10 to-destructive/5 border-destructive/20">
                        <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-sm text-muted-foreground">Flagged</p>
                                    <p className="text-3xl font-bold text-destructive">
                                        {employees.filter((e) => e.status === "flagged").length}
                                    </p>
                                </div>
                                <AlertCircle className="w-10 h-10 text-destructive/50" />
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Employee Table */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-2"
                    >
                        <Card>
                            <CardHeader className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <CardTitle className="flex items-center gap-2">
                                    <Users className="w-5 h-5 text-primary" />
                                    Registered Employees
                                </CardTitle>
                                <div className="flex gap-2">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                        <Input
                                            placeholder="Search..."
                                            className="pl-9 w-48"
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent>
                                {/* Filters */}
                                <div className="flex flex-wrap gap-2 mb-4">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Filter className="w-4 h-4" />
                                        Filters:
                                    </div>
                                    <select
                                        className="text-sm bg-secondary border border-border rounded-lg px-3 py-1.5"
                                        value={filterDesignation}
                                        onChange={(e) => setFilterDesignation(e.target.value)}
                                    >
                                        <option value="">All Designations</option>
                                        {uniqueDesignations.map((d) => (
                                            <option key={d} value={d}>
                                                {d}
                                            </option>
                                        ))}
                                    </select>
                                    <select
                                        className="text-sm bg-secondary border border-border rounded-lg px-3 py-1.5"
                                        value={filterAgency}
                                        onChange={(e) => setFilterAgency(e.target.value)}
                                    >
                                        <option value="">All Agencies</option>
                                        {uniqueAgencies.map((a) => (
                                            <option key={a} value={a}>
                                                {a}
                                            </option>
                                        ))}
                                    </select>
                                    {(filterDesignation || filterAgency) && (
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => {
                                                setFilterDesignation("");
                                                setFilterAgency("");
                                            }}
                                        >
                                            <X className="w-4 h-4 mr-1" /> Clear
                                        </Button>
                                    )}
                                </div>

                                {/* Table */}
                                <div className="overflow-x-auto">
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Employee</TableHead>
                                                <TableHead>Designation</TableHead>
                                                <TableHead>Agency</TableHead>
                                                <TableHead>Status</TableHead>
                                                <TableHead className="text-right">Actions</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {filteredEmployees.map((emp) => (
                                                <TableRow key={emp.id}>
                                                    <TableCell>
                                                        <div>
                                                            <p className="font-medium">{emp.fullName}</p>
                                                            <p className="text-xs text-muted-foreground">{emp.id}</p>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>{emp.designation}</TableCell>
                                                    <TableCell>{emp.agency}</TableCell>
                                                    <TableCell>{getStatusBadge(emp.status)}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => setSelectedEmployee(emp)}
                                                        >
                                                            <Eye className="w-4 h-4" />
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Side Panel */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="space-y-6"
                    >
                        {/* Random Selection */}
                        <Card className="border-accent/30">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg">
                                    <Shuffle className="w-5 h-5 text-accent" />
                                    Random Selection
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <p className="text-sm text-muted-foreground">
                                    Randomly select an employee for routine drug & alcohol compliance
                                    testing.
                                </p>

                                {/* File Upload */}
                                <div className="border-2 border-dashed border-border rounded-lg p-4 text-center">
                                    <input
                                        type="file"
                                        accept=".doc,.docx"
                                        className="hidden"
                                        id="file-upload"
                                        onChange={handleFileUpload}
                                    />
                                    <label
                                        htmlFor="file-upload"
                                        className="cursor-pointer flex flex-col items-center gap-2"
                                    >
                                        <Upload className="w-8 h-8 text-muted-foreground" />
                                        <span className="text-sm text-muted-foreground">
                                            Upload Word file with names
                                        </span>
                                    </label>
                                    {uploadedFile && (
                                        <div className="mt-2 flex items-center justify-center gap-2 text-sm text-primary">
                                            <FileText className="w-4 h-4" />
                                            {uploadedFile}
                                        </div>
                                    )}
                                </div>

                                <Button
                                    variant="gold"
                                    className="w-full"
                                    onClick={() => {
                                        setShowRandomPicker(true);
                                        handleRandomSelection();
                                    }}
                                >
                                    <Shuffle className="w-4 h-4 mr-2" />
                                    Pick Random Employee
                                </Button>
                            </CardContent>
                        </Card>

                        {/* Random Selection Result */}
                        <AnimatePresence>
                            {showRandomPicker && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                >
                                    <Card className={isAnimating ? "border-accent" : "border-primary"}>
                                        <CardHeader>
                                            <CardTitle className="text-lg">Selected Employee</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            {randomlySelected && (
                                                <motion.div
                                                    key={randomlySelected.id}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    className="space-y-4"
                                                >
                                                    <div className="text-center p-4 bg-secondary/50 rounded-lg">
                                                        <p className="text-2xl font-bold text-primary">
                                                            {randomlySelected.fullName}
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {randomlySelected.designation}
                                                        </p>
                                                    </div>
                                                    {!isAnimating && (
                                                        <>
                                                            <div className="space-y-2 text-sm">
                                                                <div className="flex items-center gap-2">
                                                                    <Building className="w-4 h-4 text-muted-foreground" />
                                                                    {randomlySelected.agency}
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <Mail className="w-4 h-4 text-muted-foreground" />
                                                                    {randomlySelected.email}
                                                                </div>
                                                                <div className="flex items-center gap-2">
                                                                    <Phone className="w-4 h-4 text-muted-foreground" />
                                                                    {randomlySelected.phone}
                                                                </div>
                                                            </div>
                                                            <Button
                                                                className="w-full"
                                                                onClick={() => handleSendNotification()}
                                                                disabled={isSendingEmail}
                                                            >
                                                                {isSendingEmail ? (
                                                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                                ) : (
                                                                    <Mail className="w-4 h-4 mr-2" />
                                                                )}
                                                                {isSendingEmail ? "Sending..." : "Send Test Notification"}
                                                            </Button>
                                                        </>
                                                    )}
                                                </motion.div>
                                            )}
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                </div>

                {/* Employee Detail Modal */}
                <AnimatePresence>
                    {selectedEmployee && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
                            onClick={() => setSelectedEmployee(null)}
                        >
                            <motion.div
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                exit={{ scale: 0.95, opacity: 0 }}
                                className="bg-card border border-border rounded-2xl p-6 max-w-md w-full shadow-2xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-bold">Employee Details</h2>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setSelectedEmployee(null)}
                                    >
                                        <X className="w-5 h-5" />
                                    </Button>
                                </div>

                                <div className="space-y-4">
                                    <div className="text-center p-4 bg-secondary/50 rounded-lg">
                                        <p className="text-2xl font-bold">{selectedEmployee.fullName}</p>
                                        <p className="text-muted-foreground">{selectedEmployee.id}</p>
                                        <div className="mt-2">{getStatusBadge(selectedEmployee.status)}</div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-muted-foreground">Designation</p>
                                            <p className="font-medium">{selectedEmployee.designation}</p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground">Agency</p>
                                            <p className="font-medium">{selectedEmployee.agency}</p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground">Department</p>
                                            <p className="font-medium">{selectedEmployee.department}</p>
                                        </div>
                                        <div>
                                            <p className="text-muted-foreground">Blood Group</p>
                                            <p className="font-medium">{selectedEmployee.bloodGroup}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-muted-foreground">Email</p>
                                            <p className="font-medium">{selectedEmployee.email}</p>
                                        </div>
                                        <div className="col-span-2">
                                            <p className="text-muted-foreground">Phone</p>
                                            <p className="font-medium">{selectedEmployee.phone}</p>
                                        </div>
                                    </div>

                                    <Button
                                        className="w-full"
                                        onClick={() => handleSendNotification(selectedEmployee)}
                                        disabled={isSendingEmail}
                                    >
                                        {isSendingEmail ? (
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                        ) : (
                                            <Mail className="w-4 h-4 mr-2" />
                                        )}
                                        {isSendingEmail ? "Sending..." : "Send Test Notification"}
                                    </Button>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
        </div>
    );
};

export default AdminDashboard;
