const user: { address?: { city?: string } } = {};
console.log(user.address?.city ?? "Unknown");