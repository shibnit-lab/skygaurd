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
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { useNavigate } from "react-router-dom";
import {
    Stethoscope,
    LogOut,
    Settings,
    Search,
    Eye,
    Upload,
    Mail,
    CheckCircle,
    Clock,
    AlertCircle,
    FileUp,
    Send,
    Download,
    Droplet,
    Loader2,
    Phone,
    Calendar,
    X,
} from "lucide-react";
import { toast } from "sonner";
import logoIcon from "@/assets/logo-icon.png";
import { Textarea } from "@/components/ui/textarea";

const mockAssignments = [
    {
        id: "BT-2024-0001",
        employeeId: "AI-2024-0892",
        fullName: "John Doe",
        email: "john.doe@aviation.com",
        phone: "+91 98765 43210",
        designation: "Pilot",
        agency: "Air India",
        department: "Flight Operations",
        bloodGroup: "O+",
        testDate: "2024-01-25",
        assignedDate: "2024-01-20",
        status: "pending",
        testNotes: "",
    },
    {
        id: "BT-2024-0002",
        employeeId: "SG-2024-1245",
        fullName: "Sarah Connor",
        email: "sarah.c@spicejet.com",
        phone: "+91 87654 32109",
        designation: "Co-Pilot",
        agency: "SpiceJet",
        department: "Flight Operations",
        bloodGroup: "A+",
        testDate: "2024-01-24",
        assignedDate: "2024-01-19",
        status: "completed",
        testNotes: "Normal results, all parameters within range",
    },
    {
        id: "BT-2024-0003",
        employeeId: "IG-2024-0567",
        fullName: "Rajesh Kumar",
        email: "rajesh.k@indigo.com",
        phone: "+91 76543 21098",
        designation: "Ground Staff",
        agency: "IndiGo",
        department: "Ground Operations",
        bloodGroup: "B+",
        testDate: "2024-01-26",
        assignedDate: "2024-01-21",
        status: "pending",
        testNotes: "",
    },
    {
        id: "BT-2024-0004",
        employeeId: "AI-2024-1892",
        fullName: "Priya Sharma",
        email: "priya.s@aviation.com",
        phone: "+91 65432 10987",
        designation: "Flight Engineer",
        agency: "Air India",
        department: "Engineering",
        bloodGroup: "AB+",
        testDate: "2024-01-23",
        assignedDate: "2024-01-18",
        status: "flagged",
        testNotes: "Abnormal glucose levels detected",
    },
];

const MedicalAuthorizerDashboard = () => {
    const navigate = useNavigate();
    const [assignments, setAssignments] = useState(mockAssignments);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterStatus, setFilterStatus] = useState("all");
    const [selectedAssignment, setSelectedAssignment] = useState(null);
    const [isDetailDialogOpen, setIsDetailDialogOpen] = useState(false);
    const [isResultDialogOpen, setIsResultDialogOpen] = useState(false);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [resultNotes, setResultNotes] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const filteredAssignments = assignments.filter((assignment) => {
        const matchesSearch =
            assignment.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            assignment.employeeId.toLowerCase().includes(searchTerm.toLowerCase()) ||
            assignment.email.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            filterStatus === "all" || assignment.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    const getStatusColor = (status) => {
        switch (status) {
            case "completed":
                return "bg-green-500/10 text-green-700 border-green-500/20";
            case "pending":
                return "bg-yellow-500/10 text-yellow-700 border-yellow-500/20";
            case "flagged":
                return "bg-red-500/10 text-red-700 border-red-500/20";
            default:
                return "bg-gray-500/10 text-gray-700 border-gray-500/20";
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case "completed":
                return <CheckCircle className="w-4 h-4" />;
            case "pending":
                return <Clock className="w-4 h-4" />;
            case "flagged":
                return <AlertCircle className="w-4 h-4" />;
            default:
                return null;
        }
    };

    const handleViewDetails = (assignment) => {
        setSelectedAssignment(assignment);
        setIsDetailDialogOpen(true);
    };

    const handleResultSubmission = async (assignment) => {
        setSelectedAssignment(assignment);
        setResultNotes("");
        setUploadedFile(null);
        setIsResultDialogOpen(true);
    };

    const handleFileUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 10 * 1024 * 1024) {
                toast.error("File size must be less than 10MB");
                return;
            }
            setUploadedFile(file);
            toast.success("File selected: " + file.name);
        }
    };

    const handleSubmitResult = async () => {
        if (!selectedAssignment) return;

        if (!uploadedFile && !resultNotes) {
            toast.error("Please provide test results or upload a file");
            return;
        }

        setIsSubmitting(true);
        try {
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));

            // Update assignment status
            const updatedAssignments = assignments.map((a) =>
                a.id === selectedAssignment.id
                    ? { ...a, status: "completed", testNotes: resultNotes }
                    : a
            );
            setAssignments(updatedAssignments);

            // Send notification email
            await sendNotificationEmail(selectedAssignment, "result_submitted");

            toast.success("Test results submitted successfully!");
            setIsResultDialogOpen(false);
            setSelectedAssignment(null);
            setUploadedFile(null);
            setResultNotes("");
        } catch (error) {
            toast.error("Failed to submit results");
        } finally {
            setIsSubmitting(false);
        }
    };

    const sendNotificationEmail = async (assignment, type) => {
        try {
            // This would connect to your email service
            // For now, we'll log it and show a toast
            console.log(`Email sent to admin and ${assignment.fullName} about ${type}`);
        } catch (error) {
            console.error("Email service error:", error);
        }
    };

    const handleFlagResult = async (assignment) => {
        const updatedAssignments = assignments.map((a) =>
            a.id === assignment.id ? { ...a, status: "flagged" } : a
        );
        setAssignments(updatedAssignments);

        await sendNotificationEmail(assignment, "flagged_result");
        toast.success("Result flagged and admin notified");
    };

    const stats = {
        total: assignments.length,
        pending: assignments.filter((a) => a.status === "pending").length,
        completed: assignments.filter((a) => a.status === "completed").length,
        flagged: assignments.filter((a) => a.status === "flagged").length,
    };

    return (
        <div className="min-h-screen bg-background">
            {/* Header */}
            <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-50">
                <div className="flex items-center justify-between p-4 md:p-6">
                    <div className="flex items-center gap-3">
                        <img
                            src={logoIcon}
                            alt="Logo"
                            className="w-10 h-10 cursor-pointer"
                            onClick={() => navigate("/")}
                        />
                        <div>
                            <h1 className="text-xl font-bold flex items-center gap-2">
                                <Stethoscope className="w-6 h-6 text-blue-500" />
                                Medical Authorizer
                            </h1>
                            <p className="text-xs text-muted-foreground">Blood Test Management</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => toast.info("Settings coming soon")}
                        >
                            <Settings className="w-5 h-5" />
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate("/login")}
                        >
                            <LogOut className="w-4 h-4 mr-2" />
                            Logout
                        </Button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="p-4 md:p-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0 }}
                    >
                        <Card className="border-border/50">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground">
                                    Total Assignments
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold">{stats.total}</div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Blood test assignments
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Card className="border-border/50">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-yellow-500" />
                                    Pending
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-yellow-600">
                                    {stats.pending}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Awaiting results
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Card className="border-border/50">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                    <CheckCircle className="w-4 h-4 text-green-500" />
                                    Completed
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-green-600">
                                    {stats.completed}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Results submitted
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <Card className="border-border/50">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                                    <AlertCircle className="w-4 h-4 text-red-500" />
                                    Flagged
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="text-3xl font-bold text-red-600">
                                    {stats.flagged}
                                </div>
                                <p className="text-xs text-muted-foreground mt-1">
                                    Abnormal results
                                </p>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Search and Filter */}
                <Card className="border-border/50 mb-6">
                    <CardHeader>
                        <CardTitle className="text-lg">Blood Test Assignments</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex flex-col md:flex-row gap-4 mb-6">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search by name, ID, or email..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>

                            <div className="flex gap-2">
                                {["all", "pending", "completed", "flagged"].map(
                                    (status) => (
                                        <Button
                                            key={status}
                                            variant={filterStatus === status ? "default" : "outline"}
                                            size="sm"
                                            onClick={() => setFilterStatus(status)}
                                            className="capitalize"
                                        >
                                            {status}
                                        </Button>
                                    )
                                )}
                            </div>
                        </div>

                        {/* Table */}
                        <div className="border rounded-lg overflow-hidden">
                            <Table>
                                <TableHeader>
                                    <TableRow className="bg-muted/50">
                                        <TableHead>Employee</TableHead>
                                        <TableHead>Contact</TableHead>
                                        <TableHead>Test Date</TableHead>
                                        <TableHead>Status</TableHead>
                                        <TableHead className="text-right">Actions</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    <AnimatePresence>
                                        {filteredAssignments.length > 0 ? (
                                            filteredAssignments.map((assignment, index) => (
                                                <motion.tr
                                                    key={assignment.id}
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ delay: index * 0.05 }}
                                                    className="hover:bg-muted/50 transition-colors"
                                                >
                                                    <TableCell>
                                                        <div>
                                                            <p className="font-medium">{assignment.fullName}</p>
                                                            <p className="text-xs text-muted-foreground">
                                                                {assignment.employeeId}
                                                            </p>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="text-sm">
                                                            <p className="flex items-center gap-1">
                                                                <Mail className="w-3 h-3" />
                                                                {assignment.email}
                                                            </p>
                                                            <p className="flex items-center gap-1 text-xs text-muted-foreground">
                                                                <Phone className="w-3 h-3" />
                                                                {assignment.phone}
                                                            </p>
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div className="flex items-center gap-1 text-sm">
                                                            <Calendar className="w-4 h-4 text-muted-foreground" />
                                                            {new Date(assignment.testDate).toLocaleDateString()}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell>
                                                        <div
                                                            className={`flex items-center gap-2 w-fit px-3 py-1 rounded-full text-sm border ${getStatusColor(
                                                                assignment.status
                                                            )}`}
                                                        >
                                                            {getStatusIcon(assignment.status)}
                                                            {assignment.status.charAt(0).toUpperCase() +
                                                                assignment.status.slice(1)}
                                                        </div>
                                                    </TableCell>
                                                    <TableCell className="text-right">
                                                        <div className="flex gap-2 justify-end">
                                                            <Dialog
                                                                open={
                                                                    isDetailDialogOpen &&
                                                                    selectedAssignment?.id === assignment.id
                                                                }
                                                                onOpenChange={(open) => {
                                                                    setIsDetailDialogOpen(open);
                                                                    if (!open) setSelectedAssignment(null);
                                                                }}
                                                            >
                                                                <DialogTrigger asChild>
                                                                    <Button
                                                                        variant="ghost"
                                                                        size="sm"
                                                                        onClick={() => handleViewDetails(assignment)}
                                                                    >
                                                                        <Eye className="w-4 h-4" />
                                                                    </Button>
                                                                </DialogTrigger>
                                                                <DialogContent className="max-w-2xl">
                                                                    <DialogHeader>
                                                                        <DialogTitle>Employee Details</DialogTitle>
                                                                        <DialogDescription>
                                                                            Complete blood test assignment information
                                                                        </DialogDescription>
                                                                    </DialogHeader>

                                                                    {selectedAssignment && (
                                                                        <div className="grid grid-cols-2 gap-4">
                                                                            <div className="space-y-3">
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Full Name
                                                                                    </label>
                                                                                    <p className="text-lg font-semibold">
                                                                                        {selectedAssignment.fullName}
                                                                                    </p>
                                                                                </div>
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Employee ID
                                                                                    </label>
                                                                                    <p className="font-mono text-sm">
                                                                                        {selectedAssignment.employeeId}
                                                                                    </p>
                                                                                </div>
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Email
                                                                                    </label>
                                                                                    <p className="text-sm">
                                                                                        {selectedAssignment.email}
                                                                                    </p>
                                                                                </div>
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Phone
                                                                                    </label>
                                                                                    <p className="text-sm">
                                                                                        {selectedAssignment.phone}
                                                                                    </p>
                                                                                </div>
                                                                            </div>

                                                                            <div className="space-y-3">
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Designation
                                                                                    </label>
                                                                                    <p className="text-lg font-semibold">
                                                                                        {selectedAssignment.designation}
                                                                                    </p>
                                                                                </div>
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Agency
                                                                                    </label>
                                                                                    <p className="text-sm">
                                                                                        {selectedAssignment.agency}
                                                                                    </p>
                                                                                </div>
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Department
                                                                                    </label>
                                                                                    <p className="text-sm">
                                                                                        {selectedAssignment.department}
                                                                                    </p>
                                                                                </div>
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Blood Group
                                                                                    </label>
                                                                                    <p className="text-lg font-bold text-red-600">
                                                                                        {selectedAssignment.bloodGroup}
                                                                                    </p>
                                                                                </div>
                                                                            </div>

                                                                            <div className="col-span-2 space-y-3 border-t pt-4">
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Test Date
                                                                                    </label>
                                                                                    <p className="text-sm">
                                                                                        {new Date(
                                                                                            selectedAssignment.testDate
                                                                                        ).toLocaleDateString("en-IN", {
                                                                                            weekday: "long",
                                                                                            year: "numeric",
                                                                                            month: "long",
                                                                                            day: "numeric",
                                                                                        })}
                                                                                    </p>
                                                                                </div>
                                                                                <div>
                                                                                    <label className="text-sm font-medium text-muted-foreground">
                                                                                        Assigned Date
                                                                                    </label>
                                                                                    <p className="text-sm">
                                                                                        {new Date(
                                                                                            selectedAssignment.assignedDate
                                                                                        ).toLocaleDateString()}
                                                                                    </p>
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                    )}
                                                                </DialogContent>
                                                            </Dialog>

                                                            {assignment.status !== "completed" && (
                                                                <Dialog
                                                                    open={
                                                                        isResultDialogOpen &&
                                                                        selectedAssignment?.id === assignment.id
                                                                    }
                                                                    onOpenChange={(open) => {
                                                                        setIsResultDialogOpen(open);
                                                                        if (!open) {
                                                                            setSelectedAssignment(null);
                                                                            setUploadedFile(null);
                                                                            setResultNotes("");
                                                                        }
                                                                    }}
                                                                >
                                                                    <DialogTrigger asChild>
                                                                        <Button
                                                                            variant="ghost"
                                                                            size="sm"
                                                                            className="text-blue-600 hover:text-blue-700"
                                                                            onClick={() =>
                                                                                handleResultSubmission(assignment)
                                                                            }
                                                                        >
                                                                            <Upload className="w-4 h-4" />
                                                                        </Button>
                                                                    </DialogTrigger>
                                                                    <DialogContent className="max-w-2xl">
                                                                        <DialogHeader>
                                                                            <DialogTitle>Submit Test Results</DialogTitle>
                                                                            <DialogDescription>
                                                                                Upload results for {selectedAssignment?.fullName}
                                                                            </DialogDescription>
                                                                        </DialogHeader>

                                                                        {selectedAssignment && (
                                                                            <div className="space-y-6">
                                                                                {/* Employee Summary */}
                                                                                <div className="bg-muted/50 p-4 rounded-lg">
                                                                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                                                                        <div>
                                                                                            <p className="text-muted-foreground text-xs">
                                                                                                Employee
                                                                                            </p>
                                                                                            <p className="font-semibold">
                                                                                                {selectedAssignment.fullName}
                                                                                            </p>
                                                                                        </div>
                                                                                        <div>
                                                                                            <p className="text-muted-foreground text-xs">
                                                                                                Blood Group
                                                                                            </p>
                                                                                            <p className="font-bold text-red-600">
                                                                                                {selectedAssignment.bloodGroup}
                                                                                            </p>
                                                                                        </div>
                                                                                        <div>
                                                                                            <p className="text-muted-foreground text-xs">
                                                                                                Test Date
                                                                                            </p>
                                                                                            <p className="font-semibold">
                                                                                                {new Date(
                                                                                                    selectedAssignment.testDate
                                                                                                ).toLocaleDateString()}
                                                                                            </p>
                                                                                        </div>
                                                                                        <div>
                                                                                            <p className="text-muted-foreground text-xs">
                                                                                                Designation
                                                                                            </p>
                                                                                            <p className="font-semibold">
                                                                                                {selectedAssignment.designation}
                                                                                            </p>
                                                                                        </div>
                                                                                    </div>
                                                                                </div>

                                                                                {/* File Upload */}
                                                                                <div className="space-y-3">
                                                                                    <label className="text-sm font-semibold">
                                                                                        Upload Test Results File
                                                                                    </label>
                                                                                    <div className="border-2 border-dashed rounded-lg p-6 text-center hover:bg-muted/50 transition-colors">
                                                                                        <input
                                                                                            type="file"
                                                                                            id="file-upload"
                                                                                            className="hidden"
                                                                                            onChange={handleFileUpload}
                                                                                            accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.png"
                                                                                        />
                                                                                        <label
                                                                                            htmlFor="file-upload"
                                                                                            className="cursor-pointer flex flex-col items-center gap-2"
                                                                                        >
                                                                                            <FileUp className="w-8 h-8 text-muted-foreground" />
                                                                                            <p className="text-sm font-medium">
                                                                                                {uploadedFile
                                                                                                    ? uploadedFile.name
                                                                                                    : "Click to upload or drag and drop"}
                                                                                            </p>
                                                                                            <p className="text-xs text-muted-foreground">
                                                                                                PDF, DOC, XLS, JPG, PNG (Max 10MB)
                                                                                            </p>
                                                                                        </label>
                                                                                    </div>
                                                                                    {uploadedFile && (
                                                                                        <div className="flex items-center justify-between bg-green-50 p-3 rounded border border-green-200">
                                                                                            <span className="text-sm text-green-700 font-medium">
                                                                                                ✓ {uploadedFile.name}
                                                                                            </span>
                                                                                            <button
                                                                                                onClick={() =>
                                                                                                    setUploadedFile(null)
                                                                                                }
                                                                                                className="text-green-700 hover:text-green-900"
                                                                                            >
                                                                                                <X className="w-4 h-4" />
                                                                                            </button>
                                                                                        </div>
                                                                                    )}
                                                                                </div>

                                                                                {/* Test Notes */}
                                                                                <div className="space-y-3">
                                                                                    <label className="text-sm font-semibold">
                                                                                        Test Results & Notes
                                                                                    </label>
                                                                                    <Textarea
                                                                                        placeholder="Enter test results, findings, and any additional notes..."
                                                                                        value={resultNotes}
                                                                                        onChange={(e) =>
                                                                                            setResultNotes(e.target.value)
                                                                                        }
                                                                                        className="min-h-[120px]"
                                                                                    />
                                                                                </div>

                                                                                {/* Action Buttons */}
                                                                                <div className="flex gap-3 pt-4 border-t">
                                                                                    <Button
                                                                                        variant="outline"
                                                                                        className="flex-1"
                                                                                        onClick={() => {
                                                                                            handleFlagResult(selectedAssignment);
                                                                                            setIsResultDialogOpen(false);
                                                                                        }}
                                                                                    >
                                                                                        <AlertCircle className="w-4 h-4 mr-2" />
                                                                                        Flag as Abnormal
                                                                                    </Button>
                                                                                    <Button
                                                                                        className="flex-1"
                                                                                        onClick={handleSubmitResult}
                                                                                        disabled={isSubmitting}
                                                                                    >
                                                                                        {isSubmitting ? (
                                                                                            <>
                                                                                                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                                                                                Submitting...
                                                                                            </>
                                                                                        ) : (
                                                                                            <>
                                                                                                <Send className="w-4 h-4 mr-2" />
                                                                                                Submit Results
                                                                                            </>
                                                                                        )}
                                                                                    </Button>
                                                                                </div>
                                                                            </div>
                                                                        )}
                                                                    </DialogContent>
                                                                </Dialog>
                                                            )}

                                                            {assignment.status === "completed" && (
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    className="text-green-600"
                                                                    title="Download results"
                                                                >
                                                                    <Download className="w-4 h-4" />
                                                                </Button>
                                                            )}
                                                        </div>
                                                    </TableCell>
                                                </motion.tr>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={5} className="text-center py-8">
                                                    <div className="flex flex-col items-center gap-2">
                                                        <Droplet className="w-8 h-8 text-muted-foreground" />
                                                        <p className="text-muted-foreground">
                                                            No blood test assignments found
                                                        </p>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </AnimatePresence>
                                </TableBody>
                            </Table>
                        </div>

                        <div className="mt-4 text-xs text-muted-foreground">
                            Showing {filteredAssignments.length} of {assignments.length} assignments
                        </div>
                    </CardContent>
                </Card>
            </main>

        </div >
    );
};

export default MedicalAuthorizerDashboard;
