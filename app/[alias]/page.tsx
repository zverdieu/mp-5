import { redirect } from "next/navigation";
import { getAlias } from "../lib/getAlias";

export default async function RedirectToAlias({ params }: { params: Promise<{ alias: string }> }){
    // Fetch the URL mapping from the database
    const { alias } = await params;
    const urlMapping = await getAlias(alias);

    // If alias doesn't exist...
    if (!urlMapping) {
        redirect('/')
    }
    // Otherwise redirect to the original URL
    redirect(urlMapping.originalUrl);
}