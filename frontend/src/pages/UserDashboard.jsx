import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useNavigate } from "react-router-dom";
import {
    User,
    Bell,
    Settings,
    LogOut,
    Plane,
    Edit2,
    Save,
    X,
    Mail,
    Phone,
    Building,
    Briefcase,
    Calendar,
    MapPin,
} from "lucide-react";
import { toast } from "sonner";
import logoIcon from "@/assets/logo-icon.png";

const UserDashboard = () => {
    const navigate = useNavigate();
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState({
        fullName: "John Doe",
        age: "35",
        gender: "Male",
        bloodGroup: "O+",
        phone: "+91 98765 43210",
        email: "john.doe@aviation.com",
        address: "123 Airport Road, Mumbai, Maharashtra",
        designation: "Pilot",
        agency: "Air India",
        employeeId: "AI-2024-0892",
        department: "Flight Operations",
        aviationDivision: "Domestic",
        experience: "12",
        emergencyContact: "+91 98765 12345",
    });

    const [editedProfile, setEditedProfile] = useState(profile);

    const handleSave = () => {
        setProfile(editedProfile);
        setIsEditing(false);
        toast.success("Profile updated successfully");
    };

    const handleCancel = () => {
        setEditedProfile(profile);
        setIsEditing(false);
    };

    const designations = [
        "Pilot",
        "Co-Pilot",
        "Aircraft Manager",
        "Flight Engineer",
        "Ground Staff",
        "Security Officer",
        "Air Traffic Controller",
        "Cabin Crew",
        "Maintenance Engineer",
    ];

    const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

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
                        <span className="font-semibold text-lg hidden sm:block">AWSS</span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
                        </Button>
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
                {/* Welcome Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-3xl font-bold mb-2">
                        Welcome, <span className="text-gradient-primary">{profile.fullName}</span>
                    </h1>
                    <p className="text-muted-foreground">
                        {profile.designation} at {profile.agency}
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Profile Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="lg:col-span-2"
                    >
                        <Card>
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="flex items-center gap-2">
                                    <User className="w-5 h-5 text-primary" />
                                    Profile Information
                                </CardTitle>
                                {!isEditing ? (
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => setIsEditing(true)}
                                    >
                                        <Edit2 className="w-4 h-4 mr-2" />
                                        Edit
                                    </Button>
                                ) : (
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" onClick={handleCancel}>
                                            <X className="w-4 h-4 mr-2" />
                                            Cancel
                                        </Button>
                                        <Button variant="default" size="sm" onClick={handleSave}>
                                            <Save className="w-4 h-4 mr-2" />
                                            Save
                                        </Button>
                                    </div>
                                )}
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-8">
                                    {/* Personal Details */}
                                    <div>
                                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                            <User className="w-4 h-4 text-muted-foreground" />
                                            Personal Details
                                        </h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground">Full Name</label>
                                                {isEditing ? (
                                                    <Input
                                                        value={editedProfile.fullName}
                                                        onChange={(e) =>
                                                            setEditedProfile({ ...editedProfile, fullName: e.target.value })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.fullName}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground">Age</label>
                                                {isEditing ? (
                                                    <Input
                                                        type="number"
                                                        value={editedProfile.age}
                                                        onChange={(e) =>
                                                            setEditedProfile({ ...editedProfile, age: e.target.value })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.age} years</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground">Gender</label>
                                                {isEditing ? (
                                                    <Select
                                                        value={editedProfile.gender}
                                                        onValueChange={(value) =>
                                                            setEditedProfile({ ...editedProfile, gender: value })
                                                        }
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            <SelectItem value="Male">Male</SelectItem>
                                                            <SelectItem value="Female">Female</SelectItem>
                                                            <SelectItem value="Other">Other</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                ) : (
                                                    <p className="font-medium">{profile.gender}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground">Blood Group</label>
                                                {isEditing ? (
                                                    <Select
                                                        value={editedProfile.bloodGroup}
                                                        onValueChange={(value) =>
                                                            setEditedProfile({ ...editedProfile, bloodGroup: value })
                                                        }
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {bloodGroups.map((bg) => (
                                                                <SelectItem key={bg} value={bg}>
                                                                    {bg}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                ) : (
                                                    <p className="font-medium">{profile.bloodGroup}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <Phone className="w-3 h-3" /> Phone
                                                </label>
                                                {isEditing ? (
                                                    <Input
                                                        value={editedProfile.phone}
                                                        onChange={(e) =>
                                                            setEditedProfile({ ...editedProfile, phone: e.target.value })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.phone}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <Mail className="w-3 h-3" /> Email
                                                </label>
                                                {isEditing ? (
                                                    <Input
                                                        type="email"
                                                        value={editedProfile.email}
                                                        onChange={(e) =>
                                                            setEditedProfile({ ...editedProfile, email: e.target.value })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.email}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2 md:col-span-2">
                                                <label className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <MapPin className="w-3 h-3" /> Address
                                                </label>
                                                {isEditing ? (
                                                    <Input
                                                        value={editedProfile.address}
                                                        onChange={(e) =>
                                                            setEditedProfile({ ...editedProfile, address: e.target.value })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.address}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Professional Details */}
                                    <div>
                                        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                                            <Briefcase className="w-4 h-4 text-muted-foreground" />
                                            Professional Details
                                        </h3>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground">Designation</label>
                                                {isEditing ? (
                                                    <Select
                                                        value={editedProfile.designation}
                                                        onValueChange={(value) =>
                                                            setEditedProfile({ ...editedProfile, designation: value })
                                                        }
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {designations.map((d) => (
                                                                <SelectItem key={d} value={d}>
                                                                    {d}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                ) : (
                                                    <p className="font-medium">{profile.designation}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <Building className="w-3 h-3" /> Agency
                                                </label>
                                                {isEditing ? (
                                                    <Input
                                                        value={editedProfile.agency}
                                                        onChange={(e) =>
                                                            setEditedProfile({ ...editedProfile, agency: e.target.value })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.agency}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground">Employee ID</label>
                                                <p className="font-medium">{profile.employeeId}</p>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground">Department</label>
                                                {isEditing ? (
                                                    <Input
                                                        value={editedProfile.department}
                                                        onChange={(e) =>
                                                            setEditedProfile({ ...editedProfile, department: e.target.value })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.department}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <Plane className="w-3 h-3" /> Aviation Division
                                                </label>
                                                {isEditing ? (
                                                    <Input
                                                        value={editedProfile.aviationDivision}
                                                        onChange={(e) =>
                                                            setEditedProfile({
                                                                ...editedProfile,
                                                                aviationDivision: e.target.value,
                                                            })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.aviationDivision}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" /> Experience
                                                </label>
                                                {isEditing ? (
                                                    <Input
                                                        type="number"
                                                        value={editedProfile.experience}
                                                        onChange={(e) =>
                                                            setEditedProfile({ ...editedProfile, experience: e.target.value })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.experience} years</p>
                                                )}
                                            </div>
                                            <div className="space-y-2 md:col-span-2">
                                                <label className="text-sm text-muted-foreground">Emergency Contact</label>
                                                {isEditing ? (
                                                    <Input
                                                        value={editedProfile.emergencyContact}
                                                        onChange={(e) =>
                                                            setEditedProfile({
                                                                ...editedProfile,
                                                                emergencyContact: e.target.value,
                                                            })
                                                        }
                                                    />
                                                ) : (
                                                    <p className="font-medium">{profile.emergencyContact}</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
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
                        {/* Status Card */}
                        <Card className="border-success/30 bg-success/5">
                            <CardContent className="p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-3 h-3 rounded-full bg-success animate-pulse" />
                                    <span className="font-medium text-success">Compliant Status</span>
                                </div>
                                <p className="text-sm text-muted-foreground">
                                    Your last test was cleared. You are currently in compliance with
                                    aviation safety standards.
                                </p>
                            </CardContent>
                        </Card>

                        {/* Notifications */}
                        <Card>
                            <CardHeader>
                                <CardTitle className="text-lg flex items-center gap-2">
                                    <Bell className="w-4 h-4 text-primary" />
                                    Recent Notifications
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="border-l-2 border-primary pl-4 py-2">
                                    <p className="font-medium text-sm">System Update</p>
                                    <p className="text-xs text-muted-foreground">
                                        Profile verification completed - 2 days ago
                                    </p>
                                </div>
                                <div className="border-l-2 border-accent pl-4 py-2">
                                    <p className="font-medium text-sm">Reminder</p>
                                    <p className="text-xs text-muted-foreground">
                                        Annual health check due next month
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </main>
        </div>
    );
};

export default UserDashboard;
