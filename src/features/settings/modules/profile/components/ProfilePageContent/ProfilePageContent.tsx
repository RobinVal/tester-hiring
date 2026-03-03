"use client";

import { SettingsListCard } from "@/features/settings/components/SettingsListCard";
import { SettingsListItem } from "@/features/settings/components/SettingsListItem";

export interface ProfileValuePreviews {
    nickname: string | null;
    bio: string | null;
    dateOfBirth: string | null;
    country: string | null;
    city: string | null;
    location: string | null;
}

interface ProfilePageContentProps {
    valuePreviews: ProfileValuePreviews;
}

export const ProfilePageContent = ({ valuePreviews }: ProfilePageContentProps) => {
    return (
        <div className="space-y-6" data-testid="profile-page-container">
            <h1 className="text-2xl font-semibold text-gray-900" data-testid="profile-heading">
                Profile
            </h1>

            <SettingsListCard aria-label="Profile settings" data-testid="profile-settings-card">
                <SettingsListItem
                    label="Nickname"
                    valuePreview={valuePreviews.nickname}
                    href="/settings/profile/nickname"
                    data-testid="profile-nickname-link"
                />
                <SettingsListItem
                    label="Bio"
                    valuePreview={valuePreviews.bio}
                    href="/settings/profile/bio"
                    data-testid="profile-bio-link"
                />
                <SettingsListItem
                    label="Date of birth"
                    valuePreview={valuePreviews.dateOfBirth}
                    href="/settings/profile/date-of-birth"
                    data-testid="profile-dob-link"
                />
                <SettingsListItem
                    label="Location"
                    valuePreview={valuePreviews.location}
                    href="/settings/profile/location"
                    data-testid="profile-location-link"
                />
            </SettingsListCard>
        </div>
    );
};