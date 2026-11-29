export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      aspiration_categories: {
        Row: {
          id: number
          is_active: boolean
          name: string
          slug: string
          sort_order: number
        }
        Insert: {
          id?: never
          is_active?: boolean
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          id?: never
          is_active?: boolean
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      aspiration_notes: {
        Row: {
          aspiration_id: string
          author_id: string | null
          created_at: string
          id: string
          note: string
        }
        Insert: {
          aspiration_id: string
          author_id?: string | null
          created_at?: string
          id?: string
          note: string
        }
        Update: {
          aspiration_id?: string
          author_id?: string | null
          created_at?: string
          id?: string
          note?: string
        }
        Relationships: [
          {
            foreignKeyName: "aspiration_notes_aspiration_id_fkey"
            columns: ["aspiration_id"]
            isOneToOne: false
            referencedRelation: "aspirations"
            referencedColumns: ["id"]
          },
        ]
      }
      aspiration_status_history: {
        Row: {
          aspiration_id: string
          changed_by: string | null
          created_at: string
          from_status: Database["public"]["Enums"]["aspiration_status"] | null
          id: number
          note: string | null
          to_status: Database["public"]["Enums"]["aspiration_status"]
        }
        Insert: {
          aspiration_id: string
          changed_by?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["aspiration_status"] | null
          id?: never
          note?: string | null
          to_status: Database["public"]["Enums"]["aspiration_status"]
        }
        Update: {
          aspiration_id?: string
          changed_by?: string | null
          created_at?: string
          from_status?: Database["public"]["Enums"]["aspiration_status"] | null
          id?: never
          note?: string | null
          to_status?: Database["public"]["Enums"]["aspiration_status"]
        }
        Relationships: [
          {
            foreignKeyName: "aspiration_status_history_aspiration_id_fkey"
            columns: ["aspiration_id"]
            isOneToOne: false
            referencedRelation: "aspirations"
            referencedColumns: ["id"]
          },
        ]
      }
      aspirations: {
        Row: {
          category_id: number
          client_key: string
          consent_at: string
          consent_given: boolean
          consent_version: string
          contact: string | null
          created_at: string
          id: string
          message: string
          message_hash: string
          name: string
          regency_id: number
          status: Database["public"]["Enums"]["aspiration_status"]
          status_updated_at: string
          tracking_code: string
          updated_at: string
        }
        Insert: {
          category_id: number
          client_key: string
          consent_at?: string
          consent_given: boolean
          consent_version: string
          contact?: string | null
          created_at?: string
          id?: string
          message: string
          message_hash: string
          name: string
          regency_id: number
          status?: Database["public"]["Enums"]["aspiration_status"]
          status_updated_at?: string
          tracking_code: string
          updated_at?: string
        }
        Update: {
          category_id?: number
          client_key?: string
          consent_at?: string
          consent_given?: boolean
          consent_version?: string
          contact?: string | null
          created_at?: string
          id?: string
          message?: string
          message_hash?: string
          name?: string
          regency_id?: number
          status?: Database["public"]["Enums"]["aspiration_status"]
          status_updated_at?: string
          tracking_code?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "aspirations_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "aspiration_categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "aspirations_regency_id_fkey"
            columns: ["regency_id"]
            isOneToOne: false
            referencedRelation: "regencies"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          id: number
          record_id: string | null
          table_name: string
        }
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          id?: never
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          id?: never
          record_id?: string | null
          table_name?: string
        }
        Relationships: []
      }
      news: {
        Row: {
          author_id: string | null
          body: string
          category_id: number | null
          cover_alt: string | null
          cover_path: string | null
          created_at: string
          id: string
          kind: Database["public"]["Enums"]["news_kind"]
          published_at: string | null
          slug: string
          status: Database["public"]["Enums"]["publish_status"]
          summary: string | null
          title: string
          updated_at: string
        }
        Insert: {
          author_id?: string | null
          body?: string
          category_id?: number | null
          cover_alt?: string | null
          cover_path?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["news_kind"]
          published_at?: string | null
          slug: string
          status?: Database["public"]["Enums"]["publish_status"]
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          body?: string
          category_id?: number | null
          cover_alt?: string | null
          cover_path?: string | null
          created_at?: string
          id?: string
          kind?: Database["public"]["Enums"]["news_kind"]
          published_at?: string | null
          slug?: string
          status?: Database["public"]["Enums"]["publish_status"]
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "news_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "news_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      news_categories: {
        Row: {
          id: number
          name: string
          slug: string
          sort_order: number
        }
        Insert: {
          id?: never
          name: string
          slug: string
          sort_order?: number
        }
        Update: {
          id?: never
          name?: string
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      news_media: {
        Row: {
          caption: string | null
          created_at: string
          external_url: string | null
          id: string
          kind: Database["public"]["Enums"]["media_kind"]
          news_id: string
          sort_order: number
          storage_path: string | null
        }
        Insert: {
          caption?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          kind: Database["public"]["Enums"]["media_kind"]
          news_id: string
          sort_order?: number
          storage_path?: string | null
        }
        Update: {
          caption?: string | null
          created_at?: string
          external_url?: string | null
          id?: string
          kind?: Database["public"]["Enums"]["media_kind"]
          news_id?: string
          sort_order?: number
          storage_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "news_media_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
        ]
      }
      press_releases: {
        Row: {
          created_at: string
          file_path: string
          id: string
          news_id: string | null
          published_at: string | null
          release_date: string
          status: Database["public"]["Enums"]["publish_status"]
          summary: string | null
          title: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          file_path: string
          id?: string
          news_id?: string | null
          published_at?: string | null
          release_date?: string
          status?: Database["public"]["Enums"]["publish_status"]
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          file_path?: string
          id?: string
          news_id?: string | null
          published_at?: string | null
          release_date?: string
          status?: Database["public"]["Enums"]["publish_status"]
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "press_releases_news_id_fkey"
            columns: ["news_id"]
            isOneToOne: false
            referencedRelation: "news"
            referencedColumns: ["id"]
          },
        ]
      }
      regencies: {
        Row: {
          id: number
          name: string
          sort_order: number
        }
        Insert: {
          id?: never
          name: string
          sort_order?: number
        }
        Update: {
          id?: never
          name?: string
          sort_order?: number
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          value: Json
        }
        Insert: {
          key: string
          updated_at?: string
          value?: Json
        }
        Update: {
          key?: string
          updated_at?: string
          value?: Json
        }
        Relationships: []
      }
      staff_members: {
        Row: {
          created_at: string
          full_name: string
          id: string
          is_active: boolean
          role: Database["public"]["Enums"]["staff_role"]
          updated_at: string
        }
        Insert: {
          created_at?: string
          full_name: string
          id: string
          is_active?: boolean
          role: Database["public"]["Enums"]["staff_role"]
          updated_at?: string
        }
        Update: {
          created_at?: string
          full_name?: string
          id?: string
          is_active?: boolean
          role?: Database["public"]["Enums"]["staff_role"]
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      aspiration_stats: {
        Args: never
        Returns: {
          status: Database["public"]["Enums"]["aspiration_status"]
          total: number
        }[]
      }
      has_role: {
        Args: { roles: Database["public"]["Enums"]["staff_role"][] }
        Returns: boolean
      }
      set_aspiration_status: {
        Args: {
          p_id: string
          p_note?: string
          p_status: Database["public"]["Enums"]["aspiration_status"]
        }
        Returns: undefined
      }
      submit_aspiration: {
        Args: {
          p_category_id: number
          p_client_key?: string
          p_consent: boolean
          p_consent_version: string
          p_contact?: string
          p_message: string
          p_name: string
          p_regency_id: number
          p_website?: string
        }
        Returns: string
      }
      track_aspiration: {
        Args: { p_code: string }
        Returns: {
          category_name: string
          created_at: string
          regency_name: string
          status: Database["public"]["Enums"]["aspiration_status"]
          status_updated_at: string
          timeline: Json
          tracking_code: string
        }[]
      }
    }
    Enums: {
      aspiration_status:
        | "diterima"
        | "diteruskan"
        | "ditindaklanjuti"
        | "selesai"
      media_kind: "image" | "video"
      news_kind: "berita" | "kegiatan"
      publish_status: "draft" | "published"
      staff_role: "admin" | "editor" | "aspirasi"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      aspiration_status: [
        "diterima",
        "diteruskan",
        "ditindaklanjuti",
        "selesai",
      ],
      media_kind: ["image", "video"],
      news_kind: ["berita", "kegiatan"],
      publish_status: ["draft", "published"],
      staff_role: ["admin", "editor", "aspirasi"],
    },
  },
} as const
