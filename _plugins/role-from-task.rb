# Normalizes post & person metadata at build time:
# 1. Derives each post's `role` from its `task` (_data/roles.yml), so headers need only `task:`.
# 2. Normalizes `by:` (scalar string or comma-separated string -> Array of strings) and matches
#    case-insensitively against `_people/<slug>.md` so `p.by contains slug` and `p.by | first` always work.
# 3. Marks 0-post non-staff `_people` profiles `sitemap: false` to match `<meta name="robots" content="noindex">`.

module Jekyll
  class RoleFromTask < Generator
    safe true
    priority :highest

    def generate(site)
      role_of = {}
      (site.data["roles"] || []).each { |r| (r["tasks"] || []).each { |t| role_of[t["id"]] = r["id"] } }

      people_docs = site.collections["people"] ? site.collections["people"].docs : []
      people_slugs = {}
      people_docs.each do |doc|
        s = (doc.data["slug"] || File.basename(doc.path, ".*")).to_s
        people_slugs[s.downcase] = s
      end

      authored = {}
      site.posts.docs.each do |post|
        role = role_of[post.data["task"]]
        post.data["role"] = role if role

        raw_by = post.data["by"]
        if raw_by
          handles = (raw_by.is_a?(Array) ? raw_by : raw_by.to_s.split(","))
            .map { |h| h.to_s.strip.sub(/\A@+/, "") }
            .reject(&:empty?)
            .map { |h| people_slugs[h.downcase] || h }
          post.data["by"] = handles
          handles.each { |h| authored[h] = true }
        end
      end

      people_docs.each do |doc|
        s = (doc.data["slug"] || File.basename(doc.path, ".*")).to_s
        staff = %w[instructor TA].include?(doc.data["role_in_course"].to_s)
        doc.data["sitemap"] = false if !authored[s] && !staff
      end
    end
  end
end
