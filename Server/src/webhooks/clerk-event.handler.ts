import userService from "../services/user.services.js";

export async function handleClerkEvent(event: any) {
  switch (event.type) {
    case "user.created": {
      const data = event.data;

      await userService.createUser({
        clerkId: data.id,

        email: data.email_addresses[0]?.email_address ?? "",

        username: data.username ?? "",

        firstName: data.first_name ?? "",

        lastName: data.lastName ?? "",

        imageUrl: data.imageUrl ?? "",
      });

      break;
    }

    case "user.updated": {
      const data = event.data;

      await userService.updateUser(data.id, {
        email: data.email_addresses?.[0]?.email_address ?? "",

        username: data.username ?? "",

        firstName: data.first_name ?? "",

        lastName: data.last_name ?? "",

        imageUrl: data.image_url ?? "",
      });

      break;
    }

    case "user.deleted": {
      await userService.deleteUser(event.data.id);

      break;
    }

    default:
      break;
  }
}