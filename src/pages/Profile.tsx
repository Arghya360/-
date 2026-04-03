import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { userService } from "@/services/userService";
import { authService } from "@/services/authService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Package, User as UserIcon, Heart, LogOut, Camera } from "lucide-react";

export default function Profile() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  // Form states
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [loadingAuth, setLoadingAuth] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate("/auth/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingProfile(true);
    try {
      await userService.updateProfile({ name, phone });
      toast.success("Profile updated successfully!");
    } catch (err: any) {
      toast.error(err.message || "Failed to update profile");
    } finally {
      setLoadingProfile(false);
    }
  };

  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }
    if (newPassword.length < 6) {
      toast.error("Password must be at least 6 characters.");
      return;
    }
    setLoadingAuth(true);
    try {
      await authService.updatePassword(newPassword);
      toast.success("Password updated successfully!");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      toast.error(err.message || "Failed to update password");
    } finally {
      setLoadingAuth(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files || e.target.files.length === 0) return;
    try {
      toast("Uploading image...");
      const file = e.target.files[0];
      const { avatar_url } = await userService.uploadAvatar(file);
      await userService.updateProfile({ avatar_url });
      toast.success("Profile picture updated!");
      // reload to reflect changes
      window.location.reload();
    } catch (err: any) {
      toast.error(err.message || "Failed to upload image");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center p-6">
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* Left Sidebar */}
        <div className="md:col-span-1 border border-gray-200 rounded-xl bg-white p-6 flex flex-col h-fit shadow-sm">
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-3">
              {user.avatar_url ? (
                <img src={user.avatar_url} alt="Profile" className="w-24 h-24 rounded-full object-cover border-2 border-primary" />
              ) : (
                <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center border-2 border-primary">
                  <UserIcon size={36} className="text-gray-400" />
                </div>
              )}
              <label htmlFor="avatar-upload" className="absolute bottom-0 right-0 bg-primary text-white p-1.5 rounded-full cursor-pointer hover:bg-primary/90 transition">
                <Camera size={14} />
              </label>
              <input id="avatar-upload" type="file" accept="image/*" className="hidden" onChange={handleAvatarUpload} />
            </div>
            <h3 className="font-bold text-gray-800 text-lg">{user.name}</h3>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>

          <nav className="flex flex-col gap-2 w-full mt-4">
            <button className="flex items-center gap-3 p-3 bg-green-50 text-primary font-medium rounded-lg w-full">
              <UserIcon size={18} /> Profile
            </button>
            <button onClick={() => navigate("/cart")} className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 hover:text-primary rounded-lg w-full transition">
              <Package size={18} /> My Orders
            </button>
            <button onClick={() => navigate("/shop")} className="flex items-center gap-3 p-3 text-gray-600 hover:bg-gray-50 hover:text-primary rounded-lg w-full transition">
              <Heart size={18} /> Wishlist
            </button>
            <button onClick={() => { signOut(); navigate("/"); }} className="flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 rounded-lg w-full transition mt-4">
              <LogOut size={18} /> Logout
            </button>
          </nav>
        </div>

        {/* Right Content */}
        <div className="md:col-span-3 space-y-6">
          <h2 className="text-2xl font-bold text-primary mb-2 text-center md:text-left">My Account</h2>
          
          {/* Personal Info */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">Personal Information</h3>
            <form onSubmit={handleUpdateProfile} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500">Full Name</Label>
                  <Input value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500">Email Address (Read-Only)</Label>
                  <Input value={email} disabled />
                </div>
                <div className="space-y-1.5 md:col-span-2 max-w-md">
                  <Label className="text-xs text-gray-500">Phone Number</Label>
                  <Input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Enter phone number" />
                </div>
              </div>
              <Button type="submit" disabled={loadingProfile} className="bg-[#22c55e] hover:bg-green-600 text-white rounded-full px-6">
                {loadingProfile ? "Saving..." : "Save Changes"}
              </Button>
            </form>
          </div>

          {/* Change Password */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">Change Password</h3>
            <form onSubmit={handleUpdatePassword} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500">New Password</Label>
                  <Input type="password" placeholder="Min 6 characters" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-gray-500">Confirm Password</Label>
                  <Input type="password" placeholder="Re-enter password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />
                </div>
              </div>
              <Button type="submit" disabled={loadingAuth} className="bg-[#22c55e] hover:bg-green-600 text-white rounded-full px-6">
                {loadingAuth ? "Updating..." : "Update Password"}
              </Button>
            </form>
          </div>

          {/* Recent Orders Overview */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-bold text-gray-800">Recent Orders</h3>
              <button onClick={() => navigate("/track")} className="text-green-600 text-sm hover:underline font-medium">View Details →</button>
            </div>
            
            <div className="border border-gray-100 rounded-lg p-4 flex justify-between items-center bg-gray-50/50">
              <div>
                <p className="font-bold text-gray-700 text-sm">#3689ecf7</p>
                <p className="text-xs text-gray-400">3/25/2026</p>
              </div>
              <div className="text-right">
                <span className="inline-block px-2.5 py-0.5 bg-yellow-100 text-yellow-800 text-[10px] rounded-full font-medium mb-1">processing</span>
                <p className="font-bold text-gray-800 text-sm">$3.82</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
