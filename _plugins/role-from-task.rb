# Normalizes post & person metadata at build time:
# 1. Skips completely empty post stubs (0 body content) from `site.posts` (exposing them under
#    `site.config["empty_post_stubs"]` for the contributor drawer on paper pages) so unfinished
#    blank reservations never pollute paper hubs, `/posts/`, `/feed.xml`, or `sitemap.xml`.
# 2. Derives each post's `role` from its `task` (_data/roles.yml), so headers need only `task:`.
# 3. Normalizes `by:` (scalar string or comma-separated string -> Array of strings) and matches
#    case-insensitively against `_people/<slug>.md` so `p.by contains slug` and `p.by | first` always work.
# 4. Marks 0-post non-staff `_people` profiles `sitemap: false` to match `<meta name="robots" content="noindex">`.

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

      empty_stubs = []
      site.posts.docs.reject! do |post|
        stripped = post.content.to_s.gsub(/<!--.*?-->/m, "").strip
        if stripped.empty?
          empty_stubs << {
            "paper" => post.data["paper"].to_s,
            "task" => post.data["task"].to_s,
            "title" => post.data["title"].to_s,
            "path" => post.relative_path.to_s.sub(/\A\//, ""),
          }
          true
        else
          false
        end
      end
      site.config["empty_post_stubs"] = empty_stubs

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
