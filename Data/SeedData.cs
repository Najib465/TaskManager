using Microsoft.AspNetCore.Identity;
using TaskManager.Models;
using TaskManager.Models.Enums;

namespace TaskManager.Data
{
    public static class SeedData
    {
        public static async Task Initialize(IServiceProvider serviceProvider, UserManager<ApplicationUser> userManager, RoleManager<IdentityRole> roleManager)
        {
            // Créer les rôles
            string[] roleNames = { "ADMIN", "MANAGER", "MEMBER" };
            foreach (var roleName in roleNames)
            {
                if (!await roleManager.RoleExistsAsync(roleName))
                {
                    await roleManager.CreateAsync(new IdentityRole(roleName));
                }
            }

            // Créer un admin par défaut
            var adminEmail = "admin@taskmanager.com";
            var adminUser = await userManager.FindByEmailAsync(adminEmail);
            
            if (adminUser == null)
            {
                adminUser = new ApplicationUser
                {
                    UserName = adminEmail,
                    Email = adminEmail,
                    EmailConfirmed = true,
                    Role = Role.ADMIN
                };
                var result = await userManager.CreateAsync(adminUser, "Admin@123");
                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(adminUser, "ADMIN");
                }
            }

            // Créer un manager par défaut
            var managerEmail = "manager@taskmanager.com";
            var managerUser = await userManager.FindByEmailAsync(managerEmail);
            
            if (managerUser == null)
            {
                managerUser = new ApplicationUser
                {
                    UserName = managerEmail,
                    Email = managerEmail,
                    EmailConfirmed = true,
                    Role = Role.MANAGER
                };
                var result = await userManager.CreateAsync(managerUser, "Manager@123");
                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(managerUser, "MANAGER");
                }
            }

            // Créer un member par défaut
            var memberEmail = "member@taskmanager.com";
            var memberUser = await userManager.FindByEmailAsync(memberEmail);
            
            if (memberUser == null)
            {
                memberUser = new ApplicationUser
                {
                    UserName = memberEmail,
                    Email = memberEmail,
                    EmailConfirmed = true,
                    Role = Role.MEMBER
                };
                var result = await userManager.CreateAsync(memberUser, "Member@123");
                if (result.Succeeded)
                {
                    await userManager.AddToRoleAsync(memberUser, "MEMBER");
                }
            }
        }
    }
}